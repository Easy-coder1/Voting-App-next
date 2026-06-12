-- Function to get admin dashboard summary
CREATE OR REPLACE FUNCTION get_admin_election_summary(p_election_id UUID)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_total_members INT;
  v_pending INT;
  v_approved INT;
  v_votes_cast INT;
  v_result JSONB;
BEGIN
  -- Check if admin
  IF NOT EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin') THEN
    RAISE EXCEPTION 'Not authorized';
  END IF;

  SELECT COUNT(*) INTO v_total_members FROM profiles WHERE role = 'member';
  SELECT COUNT(*) INTO v_pending FROM profiles WHERE role = 'member' AND approval_status = 'pending';
  SELECT COUNT(*) INTO v_approved FROM profiles WHERE role = 'member' AND approval_status = 'approved';
  
  -- Calculate distinct voters for the election
  SELECT COUNT(DISTINCT user_id) INTO v_votes_cast FROM votes WHERE election_id = p_election_id;

  v_result := jsonb_build_object(
    'total_members', v_total_members,
    'pending_members', v_pending,
    'approved_members', v_approved,
    'votes_cast', COALESCE(v_votes_cast, 0)
  );

  RETURN v_result;
END;
$$;

-- Function to get election results (with positions and candidates)
CREATE OR REPLACE FUNCTION get_election_results(p_election_id UUID)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_result JSONB;
BEGIN
  -- Optional: Check if results are published or if user is admin
  IF NOT EXISTS (SELECT 1 FROM elections WHERE id = p_election_id AND results_published = true) AND
     NOT EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin') THEN
    RAISE EXCEPTION 'Results not published';
  END IF;

  SELECT jsonb_agg(
    jsonb_build_object(
      'position_id', p.id,
      'position_name', p.name,
      'candidates', (
        SELECT jsonb_agg(
          jsonb_build_object(
            'candidate_id', c.id,
            'full_name', c.full_name,
            'photo_url', c.photo_url,
            'votes_count', (SELECT COUNT(*) FROM votes v WHERE v.candidate_id = c.id AND v.election_id = p_election_id)
          )
        )
        FROM candidates c
        WHERE c.position_id = p.id
      )
    )
  ) INTO v_result
  FROM positions p
  WHERE p.election_id = p_election_id;

  RETURN COALESCE(v_result, '[]'::jsonb);
END;
$$;

-- Function to securely cast a vote
CREATE OR REPLACE FUNCTION cast_vote(p_candidate_id UUID, p_position_id UUID, p_election_id UUID)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_user_id UUID := auth.uid();
  v_voting_rights BOOLEAN;
  v_approval_status TEXT;
  v_election_status TEXT;
BEGIN
  -- Verify user exists and get rights
  SELECT voting_rights, approval_status INTO v_voting_rights, v_approval_status 
  FROM profiles WHERE id = v_user_id;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'User profile not found';
  END IF;

  IF v_approval_status != 'approved' OR v_voting_rights = false THEN
    RAISE EXCEPTION 'User does not have voting rights';
  END IF;

  -- Verify election is open
  SELECT status INTO v_election_status FROM elections WHERE id = p_election_id;
  
  IF v_election_status != 'open' THEN
    RAISE EXCEPTION 'Election is not open';
  END IF;

  -- Insert the vote (the UNIQUE constraint handles duplicate prevention)
  INSERT INTO votes (user_id, candidate_id, position_id, election_id)
  VALUES (v_user_id, p_candidate_id, p_position_id, p_election_id);
  
END;
$$;

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import type { Metadata } from 'next'
import { VotingBooth } from '@/features/member/components/voting-booth'

export const metadata: Metadata = {
  title: 'Voting Booth — NUTFS E-Voting',
}

export default async function VotePage({ searchParams }: { searchParams: { election?: string } }) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('approval_status, voting_rights')
    .eq('id', user.id)
    .single()

  if (profile?.approval_status !== 'approved' || !profile?.voting_rights) {
    redirect('/dashboard') // Not allowed to vote
  }

  // Get active election
  let query = supabase.from('elections').select('*').eq('status', 'open')
  if (searchParams.election) {
    query = query.eq('id', searchParams.election)
  }
  
  const { data: elections } = await query.limit(1)
  const election = elections?.[0]

  if (!election) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold text-slate-900">No active election found</h1>
        <p className="text-slate-500 mt-2">The election may have closed or does not exist.</p>
      </div>
    )
  }

  // Check if already voted
  const { count } = await supabase
    .from('votes')
    .select('*', { count: 'exact', head: true })
    .eq('election_id', election.id)
    .eq('user_id', user.id)
  
  if ((count || 0) > 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Vote Already Submitted</h1>
        <p className="text-slate-500 mt-2">You have already cast your vote for this election.</p>
      </div>
    )
  }

  // Fetch positions and candidates
  const { data: positions } = await supabase
    .from('positions')
    .select('id, name, description')
    .eq('election_id', election.id)

  const { data: candidates } = await supabase
    .from('candidates')
    .select('id, position_id, full_name, manifesto, photo_url')
    .in('position_id', positions?.map(p => p.id) || [])

  const electionData = {
    ...election,
    positions: positions?.map(p => ({
      ...p,
      candidates: candidates?.filter(c => c.position_id === p.id) || []
    })) || []
  }

  return (
    <VotingBooth election={electionData} userId={user.id} />
  )
}

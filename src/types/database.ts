export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          first_name: string
          last_name: string
          other_name: string | null
          programme: string | null
          level: string | null
          role: 'admin' | 'member'
          approval_status: 'pending' | 'approved' | 'rejected' | 'suspended'
          voting_rights: boolean
          avatar_url: string | null
          created_at: string
        }
        Insert: {
          id: string
          email: string
          first_name: string
          last_name: string
          other_name?: string | null
          programme?: string | null
          level?: string | null
          role?: 'admin' | 'member'
          approval_status?: 'pending' | 'approved' | 'rejected' | 'suspended'
          voting_rights?: boolean
          avatar_url?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          email?: string
          first_name?: string
          last_name?: string
          other_name?: string | null
          programme?: string | null
          level?: string | null
          role?: 'admin' | 'member'
          approval_status?: 'pending' | 'approved' | 'rejected' | 'suspended'
          voting_rights?: boolean
          avatar_url?: string | null
          created_at?: string
        }
      }
      elections: {
        Row: {
          id: string
          title: string
          description: string | null
          start_date: string
          end_date: string
          status: 'upcoming' | 'open' | 'closed'
          results_published: boolean
          created_at: string
        }
        Insert: {
          id?: string
          title: string
          description?: string | null
          start_date: string
          end_date: string
          status?: 'upcoming' | 'open' | 'closed'
          results_published?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string | null
          start_date?: string
          end_date?: string
          status?: 'upcoming' | 'open' | 'closed'
          results_published?: boolean
          created_at?: string
        }
      }
      positions: {
        Row: {
          id: string
          election_id: string
          name: string
          description: string | null
          created_at: string
        }
        Insert: {
          id?: string
          election_id: string
          name: string
          description?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          election_id?: string
          name?: string
          description?: string | null
          created_at?: string
        }
      }
      candidates: {
        Row: {
          id: string
          position_id: string
          full_name: string
          manifesto: string | null
          photo_url: string | null
          created_at: string
        }
        Insert: {
          id?: string
          position_id: string
          full_name: string
          manifesto?: string | null
          photo_url?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          position_id?: string
          full_name?: string
          manifesto?: string | null
          photo_url?: string | null
          created_at?: string
        }
      }
      votes: {
        Row: {
          id: string
          user_id: string
          candidate_id: string
          position_id: string
          election_id: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          candidate_id: string
          position_id: string
          election_id: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          candidate_id?: string
          position_id?: string
          election_id?: string
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_admin_election_summary: {
        Args: {
          p_election_id: string
        }
        Returns: Json
      }
      get_election_results: {
        Args: {
          p_election_id: string
        }
        Returns: Json
      }
      cast_vote: {
        Args: {
          p_candidate_id: string
          p_position_id: string
          p_election_id: string
        }
        Returns: undefined
      }
    }
    Enums: {
      [_ in never]: never
    }
  }
}

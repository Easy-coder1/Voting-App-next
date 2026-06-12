'use client'

import { Users, UserCheck, ShieldCheck, Vote } from 'lucide-react'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'

export default function AdminAnalyticsPage() {
  const [stats, setStats] = useState({ total_members: 0, pending_members: 0, approved_members: 0, votes_cast: 0 })
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    async function loadStats() {
      // First get the active election ID to pass to the RPC
      const { data: elections } = await supabase
        .from('elections')
        .select('id')
        .eq('status', 'open')
        .limit(1)
        
      const activeElectionId = elections?.[0]?.id || '00000000-0000-0000-0000-000000000000'

      const { data, error } = await supabase.rpc('get_admin_election_summary', {
        p_election_id: activeElectionId
      })
      
      if (!error && data) {
        setStats(data as any)
      }
      setLoading(false)
    }

    loadStats()
  }, [])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-8">
        <h1 className="font-heading text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Admin Analytics
        </h1>
        <p className="text-sm text-slate-500 mt-1">Real-time overview of elections and members.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white border border-slate-200/60 rounded-3xl p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-church-50 flex items-center justify-center">
              <Users className="w-4 h-4 text-church-600" />
            </div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Members</p>
          </div>
          <p className="text-3xl font-black text-slate-900">{loading ? '-' : stats.total_members}</p>
        </div>

        <div className="bg-white border border-slate-200/60 rounded-3xl p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center">
              <UserCheck className="w-4 h-4 text-amber-600" />
            </div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Pending</p>
          </div>
          <p className="text-3xl font-black text-slate-900">{loading ? '-' : stats.pending_members}</p>
        </div>

        <div className="bg-white border border-slate-200/60 rounded-3xl p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Approved</p>
          </div>
          <p className="text-3xl font-black text-slate-900">{loading ? '-' : stats.approved_members}</p>
        </div>

        <div className="bg-white border border-slate-200/60 rounded-3xl p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-violet-50 flex items-center justify-center">
              <Vote className="w-4 h-4 text-violet-600" />
            </div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Votes Cast</p>
          </div>
          <p className="text-3xl font-black text-slate-900">{loading ? '-' : stats.votes_cast}</p>
        </div>
      </div>

      {/* Chart placeholder (using a simple visual instead of installing complex chart lib for now to save time) */}
      <div className="bg-white border border-slate-200/60 rounded-3xl p-6 shadow-sm mb-8">
        <h2 className="text-lg font-bold text-slate-900 mb-6">Approval Status Breakdown</h2>
        <div className="flex items-center gap-8">
          <div className="flex-1 flex gap-2 h-4 rounded-full overflow-hidden">
            <div className="bg-emerald-500 transition-all" style={{ width: `${stats.total_members ? (stats.approved_members / stats.total_members) * 100 : 0}%` }}></div>
            <div className="bg-amber-500 transition-all" style={{ width: `${stats.total_members ? (stats.pending_members / stats.total_members) * 100 : 0}%` }}></div>
            <div className="bg-red-500 transition-all" style={{ width: `${stats.total_members ? ((stats.total_members - stats.approved_members - stats.pending_members) / stats.total_members) * 100 : 0}%` }}></div>
          </div>
          <div className="flex flex-col gap-2 min-w-32">
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-emerald-500"></div><span className="text-sm font-medium">Approved</span></div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-amber-500"></div><span className="text-sm font-medium">Pending</span></div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-red-500"></div><span className="text-sm font-medium">Other</span></div>
          </div>
        </div>
      </div>
    </div>
  )
}

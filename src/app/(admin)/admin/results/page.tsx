'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Trophy, Users, BarChart } from 'lucide-react'

export default function AdminResultsPage() {
  const [elections, setElections] = useState<any[]>([])
  const [selectedElection, setSelectedElection] = useState<any>(null)
  const [results, setResults] = useState<any[]>([])
  const [stats, setStats] = useState<any>(null)
  const supabase = createClient()

  useEffect(() => {
    loadElections()
  }, [])

  useEffect(() => {
    if (selectedElection) {
      loadResults(selectedElection.id)
    } else {
      setResults([])
      setStats(null)
    }
  }, [selectedElection])

  async function loadElections() {
    const { data } = await supabase.from('elections').select('*').order('start_date', { ascending: false })
    if (data) setElections(data)
  }

  async function loadResults(electionId: string) {
    const { data: resultsData } = await supabase.rpc('get_election_results', { p_election_id: electionId })
    const { data: statsData } = await supabase.rpc('get_admin_election_summary', { p_election_id: electionId })
    
    if (resultsData) setResults(resultsData as any)
    if (statsData) setStats(statsData as any)
  }

  async function togglePublish() {
    if (!selectedElection) return
    const newState = !selectedElection.results_published
    await supabase.from('elections').update({ results_published: newState }).eq('id', selectedElection.id)
    setSelectedElection({ ...selectedElection, results_published: newState })
    // Refresh election list to reflect state
    loadElections()
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-8">
        <h1 className="font-heading text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Results & Analytics</h1>
        <p className="text-sm text-slate-500 mt-1">View comprehensive voting results and turnouts.</p>
      </div>

      <div className="bg-white border border-slate-200/60 rounded-3xl p-6 shadow-sm mb-8">
        <label className="block text-xs font-semibold text-slate-500 mb-2">Select Election</label>
        <select 
          onChange={e => setSelectedElection(elections.find(el => el.id === e.target.value) || null)} 
          className="w-full max-w-md px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-church-500 font-medium"
        >
          <option value="">-- Choose Election --</option>
          {elections.map(e => <option key={e.id} value={e.id}>{e.title}</option>)}
        </select>
      </div>

      {selectedElection && stats && (
        <div className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-glass-dark">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase ${selectedElection.status === 'open' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/10 text-slate-300'}`}>
                  {selectedElection.status}
                </span>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase ${selectedElection.results_published ? 'bg-church-500/20 text-church-300' : 'bg-slate-800 text-slate-400'}`}>
                  {selectedElection.results_published ? 'Published to Members' : 'Hidden from Members'}
                </span>
              </div>
              <h2 className="font-heading text-2xl font-bold">{selectedElection.title}</h2>
            </div>
            <button 
              onClick={togglePublish}
              className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                selectedElection.results_published 
                  ? 'bg-slate-800 hover:bg-slate-700 text-white' 
                  : 'bg-white text-slate-900 hover:bg-slate-100'
              }`}
            >
              {selectedElection.results_published ? 'Unpublish Results' : 'Publish Results'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white border border-slate-200/60 rounded-3xl p-5 shadow-sm">
              <div className="flex items-center gap-3 mb-1">
                <Users className="w-4 h-4 text-slate-400" />
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Eligible Voters</p>
              </div>
              <p className="text-2xl font-black text-slate-900">{stats.approved_members}</p>
            </div>
            <div className="bg-white border border-slate-200/60 rounded-3xl p-5 shadow-sm">
              <div className="flex items-center gap-3 mb-1">
                <BarChart className="w-4 h-4 text-church-500" />
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Votes</p>
              </div>
              <p className="text-2xl font-black text-slate-900">{stats.votes_cast}</p>
            </div>
            <div className="bg-white border border-slate-200/60 rounded-3xl p-5 shadow-sm">
              <div className="flex items-center gap-3 mb-1">
                <Trophy className="w-4 h-4 text-amber-500" />
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Turnout</p>
              </div>
              <p className="text-2xl font-black text-slate-900">
                {stats.approved_members > 0 ? Math.round((stats.votes_cast / stats.approved_members) * 100) : 0}%
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {results.map((pos: any) => {
              const totalPosVotes = pos.candidates.reduce((sum: number, c: any) => sum + c.votes_count, 0)
              // Sort descending
              const sortedCandidates = [...pos.candidates].sort((a, b) => b.votes_count - a.votes_count)
              const winner = sortedCandidates[0]

              return (
                <div key={pos.position_id} className="bg-white border border-slate-200/60 rounded-3xl p-6 shadow-sm">
                  <h3 className="font-heading text-xl font-bold text-slate-900 mb-6 pb-4 border-b border-slate-100">{pos.position_name}</h3>
                  <div className="space-y-5">
                    {sortedCandidates.map((c: any, index: number) => {
                      const percentage = totalPosVotes > 0 ? (c.votes_count / totalPosVotes) * 100 : 0
                      const isWinner = index === 0 && c.votes_count > 0 && selectedElection.status === 'closed'
                      
                      return (
                        <div key={c.candidate_id}>
                          <div className="flex justify-between items-end mb-2">
                            <div className="flex items-center gap-2">
                              {isWinner && <Trophy className="w-4 h-4 text-amber-500" />}
                              <p className={`font-bold ${isWinner ? 'text-slate-900' : 'text-slate-700'}`}>{c.full_name}</p>
                            </div>
                            <div className="text-right">
                              <span className="font-bold text-slate-900">{c.votes_count}</span>
                              <span className="text-xs text-slate-500 ml-1">({percentage.toFixed(1)}%)</span>
                            </div>
                          </div>
                          <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full transition-all duration-1000 ${isWinner ? 'bg-amber-400' : 'bg-church-500'}`}
                              style={{ width: `${percentage}%` }}
                            ></div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

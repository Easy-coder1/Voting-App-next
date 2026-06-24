'use client'

import { useEffect, useMemo, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Plus, Trash2 } from 'lucide-react'
import type { Election } from '@/types/database'

export default function AdminElectionsPage() {
  const [elections, setElections] = useState<Election[]>([])
  const supabase = useMemo(() => createClient(), [])

  const refreshElections = () => {
    supabase
      .from('elections')
      .select('*')
      .order('start_date', { ascending: false })
      .then(({ data }) => {
        if (data) setElections(data)
      })
  }

  useEffect(() => {
    supabase
      .from('elections')
      .select('*')
      .order('start_date', { ascending: false })
      .then(({ data }) => {
        if (data) setElections(data)
      })
  }, [supabase])

  async function updateStatus(id: string, status: Election['status']) {
    await supabase.from('elections').update({ status }).eq('id', id)
    refreshElections()
  }

  async function deleteElection(id: string) {
    if (confirm('Are you sure? This will delete all positions, candidates, and votes for this election.')) {
      await supabase.from('elections').delete().eq('id', id)
      refreshElections()
    }
  }

  const handleCreate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    await supabase.from('elections').insert({
      title: formData.get('title') as string,
      start_date: formData.get('start_date') as string,
      end_date: formData.get('end_date') as string,
    })
    e.currentTarget.reset()
    refreshElections()
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-8">
        <h1 className="font-heading text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Elections</h1>
        <p className="text-sm text-slate-500 mt-1">Manage elections and statuses.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-white border border-slate-200/60 rounded-3xl p-6 shadow-sm">
            <h2 className="font-bold text-slate-900 mb-4">Create Election</h2>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Title</label>
                <input name="title" required className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-church-500" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Start Date</label>
                <input type="datetime-local" name="start_date" required className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-church-500" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">End Date</label>
                <input type="datetime-local" name="end_date" required className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-church-500" />
              </div>
              <button type="submit" className="w-full flex items-center justify-center gap-2 bg-church-600 text-white px-4 py-2.5 rounded-xl font-bold text-sm shadow-premium hover:bg-church-500 transition-colors">
                <Plus className="w-4 h-4" /> Create
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="space-y-4">
            {elections.map(election => (
              <div key={election.id} className="bg-white border border-slate-200/60 rounded-2xl p-5 shadow-sm flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-bold text-slate-900">{election.title}</h3>
                  <p className="text-xs text-slate-500 mt-1">{new Date(election.start_date).toLocaleString()} - {new Date(election.end_date).toLocaleString()}</p>
                </div>
                <div className="flex items-center gap-4">
                  <select 
                    value={election.status}
                    onChange={(e) => updateStatus(election.id, e.target.value as Election['status'])}
                    className={`text-xs font-bold uppercase rounded-full px-3 py-1.5 border-0 cursor-pointer ${
                      election.status === 'open' ? 'bg-emerald-100 text-emerald-800' :
                      election.status === 'upcoming' ? 'bg-amber-100 text-amber-800' :
                      'bg-slate-100 text-slate-800'
                    }`}
                  >
                    <option value="upcoming">Upcoming</option>
                    <option value="open">Open</option>
                    <option value="closed">Closed</option>
                  </select>
                  <button onClick={() => deleteElection(election.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
            {elections.length === 0 && <p className="text-slate-500 text-center py-8">No elections created yet.</p>}
          </div>
        </div>
      </div>
    </div>
  )
}

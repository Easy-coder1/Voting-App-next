'use client'

import { useEffect, useMemo, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Plus, Trash2, UserCircle } from 'lucide-react'
import type { Candidate, Election, Position } from '@/types/database'

export default function AdminCandidatesPage() {
  const [elections, setElections] = useState<Election[]>([])
  const [positions, setPositions] = useState<Position[]>([])
  const [candidates, setCandidates] = useState<Candidate[]>([])
  const [selectedElection, setSelectedElection] = useState('')
  const [selectedPosition, setSelectedPosition] = useState('')

  const supabase = useMemo(() => createClient(), [])

  useEffect(() => {
    supabase
      .from('elections')
      .select('*')
      .order('start_date', { ascending: false })
      .then(({ data }) => {
        if (data) setElections(data)
      })
  }, [supabase])

  useEffect(() => {
    if (!selectedElection) return

    supabase
      .from('positions')
      .select('*')
      .eq('election_id', selectedElection)
      .then(({ data }) => {
        if (data) setPositions(data)
      })
  }, [selectedElection, supabase])

  useEffect(() => {
    if (!selectedPosition) return

    supabase
      .from('candidates')
      .select('*')
      .eq('position_id', selectedPosition)
      .then(({ data }) => {
        if (data) setCandidates(data)
      })
  }, [selectedPosition, supabase])

  const displayedPositions = selectedElection ? positions : []
  const displayedCandidates = selectedPosition ? candidates : []

  const refreshPositions = () => {
    if (!selectedElection) return
    supabase
      .from('positions')
      .select('*')
      .eq('election_id', selectedElection)
      .then(({ data }) => {
        if (data) setPositions(data)
      })
  }

  const refreshCandidates = () => {
    if (!selectedPosition) return
    supabase
      .from('candidates')
      .select('*')
      .eq('position_id', selectedPosition)
      .then(({ data }) => {
        if (data) setCandidates(data)
      })
  }

  const handleElectionChange = (electionId: string) => {
    setSelectedElection(electionId)
    setSelectedPosition('')
    setPositions([])
    setCandidates([])
  }

  const handlePositionChange = (positionId: string) => {
    setSelectedPosition(positionId)
    setCandidates([])
  }

  const handleCreatePosition = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!selectedElection) return
    const formData = new FormData(e.currentTarget)
    await supabase.from('positions').insert({
      election_id: selectedElection,
      name: formData.get('name') as string,
    })
    e.currentTarget.reset()
    refreshPositions()
  }

  const handleCreateCandidate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!selectedPosition) return
    const formData = new FormData(e.currentTarget)
    const file = formData.get('photo') as File
    let photo_url = ''

    if (file && file.size > 0) {
      const ext = file.name.split('.').pop()
      const fileName = `${crypto.randomUUID()}.${ext}`
      const { data } = await supabase.storage.from('candidate-photos').upload(fileName, file)
      if (data) {
        const { data: publicUrlData } = supabase.storage.from('candidate-photos').getPublicUrl(fileName)
        photo_url = publicUrlData.publicUrl
      }
    }

    await supabase.from('candidates').insert({
      position_id: selectedPosition,
      full_name: formData.get('full_name') as string,
      manifesto: formData.get('manifesto') as string,
      photo_url,
    })
    e.currentTarget.reset()
    refreshCandidates()
  }

  async function deleteCandidate(id: string) {
    if (confirm('Delete this candidate?')) {
      await supabase.from('candidates').delete().eq('id', id)
      refreshCandidates()
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-8">
        <h1 className="font-heading text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Candidates</h1>
        <p className="text-sm text-slate-500 mt-1">Manage positions and candidates for elections.</p>
      </div>

      <div className="bg-white border border-slate-200/60 rounded-3xl p-6 shadow-sm mb-8 flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <label className="block text-xs font-semibold text-slate-500 mb-1">Select Election</label>
          <select value={selectedElection} onChange={e => handleElectionChange(e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-church-500 font-medium">
            <option value="">-- Choose Election --</option>
            {elections.map(e => <option key={e.id} value={e.id}>{e.title}</option>)}
          </select>
        </div>
        <div className="flex-1">
          <label className="block text-xs font-semibold text-slate-500 mb-1">Select Position</label>
          <select disabled={!selectedElection} value={selectedPosition} onChange={e => handlePositionChange(e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-church-500 font-medium disabled:opacity-50">
            <option value="">-- Choose Position --</option>
            {displayedPositions.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </div>
      </div>

      {selectedElection && !selectedPosition && (
        <div className="bg-white border border-slate-200/60 rounded-3xl p-6 shadow-sm max-w-md">
          <h2 className="font-bold text-slate-900 mb-4">Add Position</h2>
          <form onSubmit={handleCreatePosition} className="flex gap-2">
            <input name="name" required placeholder="e.g. President" className="flex-1 px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-church-500" />
            <button type="submit" className="bg-church-600 text-white px-4 py-2 rounded-xl font-bold text-sm shadow-sm hover:bg-church-500 transition-colors">Add</button>
          </form>
          <div className="mt-4 flex flex-wrap gap-2">
            {displayedPositions.map(p => (
              <span key={p.id} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-lg text-xs font-semibold">{p.name}</span>
            ))}
          </div>
        </div>
      )}

      {selectedPosition && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white border border-slate-200/60 rounded-3xl p-6 shadow-sm">
              <h2 className="font-bold text-slate-900 mb-4">Add Candidate</h2>
              <form onSubmit={handleCreateCandidate} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Full Name</label>
                  <input name="full_name" required className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-church-500" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Manifesto / Slogan</label>
                  <input name="manifesto" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-church-500" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Photo</label>
                  <input type="file" name="photo" accept="image/*" className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-church-50 file:text-church-700 hover:file:bg-church-100 cursor-pointer" />
                </div>
                <button type="submit" className="w-full flex items-center justify-center gap-2 bg-church-600 text-white px-4 py-2.5 rounded-xl font-bold text-sm shadow-premium hover:bg-church-500 transition-colors">
                  <Plus className="w-4 h-4" /> Add Candidate
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {displayedCandidates.map(candidate => (
              <div key={candidate.id} className="bg-white border border-slate-200/60 rounded-3xl p-5 shadow-sm flex items-center gap-4">
                {candidate.photo_url ? (
                  <img src={candidate.photo_url} alt={candidate.full_name} className="w-16 h-16 rounded-full object-cover border border-slate-200" />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center">
                    <UserCircle className="w-8 h-8 text-slate-300" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-slate-900 truncate">{candidate.full_name}</p>
                  <p className="text-xs text-slate-500 truncate mt-0.5">{candidate.manifesto || 'No manifesto'}</p>
                </div>
                <button onClick={() => deleteCandidate(candidate.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
            {displayedCandidates.length === 0 && <p className="text-slate-500 sm:col-span-2 py-8 text-center">No candidates added yet.</p>}
          </div>
        </div>
      )}
    </div>
  )
}

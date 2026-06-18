'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Check, ChevronRight, AlertCircle, Loader2 } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

type Candidate = { id: string, full_name: string, photo_url: string | null }
type Position = { id: string, name: string, candidates: Candidate[] }
type Election = { id: string, title: string, positions: Position[] }

export function VotingBooth({ election }: { election: Election; userId: string }) {
  const router = useRouter()
  const [selections, setSelections] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  const totalPositions = election.positions.length
  const selectedCount = Object.keys(selections).length
  const progressPercent = totalPositions > 0 ? (selectedCount / totalPositions) * 100 : 0

  const handleSelect = (positionId: string, candidateId: string) => {
    setSelections(prev => ({
      ...prev,
      [positionId]: candidateId
    }))
  }

  const handleSubmit = async () => {
    if (selectedCount < totalPositions) {
      if (!confirm(`You have only voted for ${selectedCount} out of ${totalPositions} positions. Are you sure you want to submit?`)) {
        return
      }
    }

    setIsSubmitting(true)
    setError(null)
    const supabase = createClient()

    try {
      // Cast votes using RPC or direct inserts
      // We will do direct inserts in a loop or batch if RLS permits. Actually, we should call the RPC we made: cast_vote
      
      for (const [positionId, candidateId] of Object.entries(selections)) {
        const { error: rpcError } = await supabase.rpc('cast_vote', {
          p_candidate_id: candidateId,
          p_position_id: positionId,
          p_election_id: election.id
        })
        
        if (rpcError) throw new Error(`Failed to cast vote for position: ${rpcError.message}`)
      }

      router.push('/dashboard?voted=true')
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to submit ballot')
      setIsSubmitting(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 pb-32">
      <div className="mb-8">
        <h1 className="font-heading text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          {election.title}
        </h1>
        <p className="text-sm text-slate-500 mt-1">Please select one candidate for each position.</p>
      </div>

      {/* Progress Bar (Sticky Mobile) */}
      <div className="sticky top-0 z-30 bg-slate-50/90 backdrop-blur-md pt-2 pb-4 mb-8 -mx-4 px-4 sm:mx-0 sm:px-0">
        <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-2 uppercase tracking-wide">
          <span>Voting Progress</span>
          <span className="text-church-600">{selectedCount} / {totalPositions} Selected</span>
        </div>
        <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-church-600 to-violet-500 rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl mb-6 flex items-center gap-3">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <p className="text-sm font-semibold">{error}</p>
        </div>
      )}

      <div className="space-y-10">
        {election.positions.map((position) => (
          <div key={position.id} className="scroll-mt-24" id={`pos-${position.id}`}>
            <h2 className="font-heading text-xl font-bold text-slate-900 border-b border-slate-200 pb-3 mb-5">
              {position.name}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {position.candidates.map((candidate) => {
                const isSelected = selections[position.id] === candidate.id;
                
                return (
                  <label 
                    key={candidate.id}
                    className={`relative flex items-center p-4 cursor-pointer rounded-2xl border-2 transition-all duration-300 ${
                      isSelected 
                        ? 'border-church-500 bg-church-50/50 shadow-soft' 
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <input 
                      type="radio" 
                      name={`position-${position.id}`} 
                      value={candidate.id}
                      checked={isSelected}
                      onChange={() => handleSelect(position.id, candidate.id)}
                      className="sr-only"
                    />
                    
                    <div className="flex items-center flex-1 gap-4">
                      {candidate.photo_url ? (
                        <img src={candidate.photo_url} alt={candidate.full_name} className="w-12 h-12 rounded-full object-cover border border-slate-200" />
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-church-500 to-violet-500 flex items-center justify-center text-white font-bold text-lg">
                          {candidate.full_name.substring(0, 2).toUpperCase()}
                        </div>
                      )}
                      <div>
                        <p className="font-bold text-slate-900">{candidate.full_name}</p>
                        <p className="text-xs font-medium text-slate-500 mt-0.5">Tap to select</p>
                      </div>
                    </div>

                    <div className={`w-6 h-6 rounded-full flex items-center justify-center border-2 flex-shrink-0 transition-colors ${
                      isSelected ? 'border-church-500 bg-church-500' : 'border-slate-300 bg-white'
                    }`}>
                      {isSelected && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
                    </div>
                  </label>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 sm:p-6 bg-white border-t border-slate-200 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] z-40 md:left-64">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
          <div className="hidden sm:block">
            <p className="text-sm font-bold text-slate-900">{selectedCount} of {totalPositions} selected</p>
            <p className="text-xs text-slate-500">You can submit at any time.</p>
          </div>
          <button
            onClick={handleSubmit}
            disabled={isSubmitting || selectedCount === 0}
            className="w-full sm:w-auto flex-1 sm:flex-none flex justify-center items-center px-8 py-3.5 rounded-full text-base font-bold text-white bg-gradient-to-r from-church-600 to-church-500 hover:from-church-500 hover:to-church-400 shadow-premium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                Submit Ballot
                <ChevronRight className="w-5 h-5 ml-1" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

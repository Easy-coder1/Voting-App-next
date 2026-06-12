import { createClient } from '@/lib/supabase/server'
import type { Metadata } from 'next'
import { Calendar } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Elections — NUTFS E-Voting',
}

export default async function ElectionsPage() {
  const supabase = await createClient()
  
  const { data: elections } = await supabase
    .from('elections')
    .select('*')
    .order('start_date', { ascending: false })

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-8">
        <h1 className="font-heading text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          All Elections
        </h1>
        <p className="text-sm text-slate-500 mt-1">View current and past elections.</p>
      </div>

      <div className="space-y-4">
        {elections?.map((election) => (
          <div key={election.id} className="bg-white border border-slate-200/60 rounded-2xl p-6 flex flex-col sm:flex-row justify-between gap-4">
            <div>
              <h3 className="font-bold text-slate-900">{election.title}</h3>
              <p className="text-sm text-slate-500 mt-1 flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                {new Date(election.start_date).toLocaleDateString()} - {new Date(election.end_date).toLocaleDateString()}
              </p>
            </div>
            <div className="flex items-center">
               <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
                  election.status === 'open' 
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/60' 
                    : election.status === 'upcoming' ? 'bg-amber-50 text-amber-700 border border-amber-200/60'
                    : 'bg-slate-50 text-slate-700 border border-slate-200/60'
                }`}>
                  {election.status}
                </span>
            </div>
          </div>
        ))}

        {!elections?.length && (
          <div className="text-center py-12 bg-white rounded-3xl border border-slate-200/60">
            <p className="text-slate-500">No elections found.</p>
          </div>
        )}
      </div>
    </div>
  )
}

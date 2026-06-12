import { createClient } from '@/lib/supabase/server'
import type { Metadata } from 'next'
import { UserCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Profile — NUTFS E-Voting',
}

export default async function ProfilePage() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user?.id)
    .single()

  if (!profile) return null

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-8">
        <h1 className="font-heading text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          My Profile
        </h1>
      </div>

      <div className="bg-white border border-slate-200/60 rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-4 mb-8 pb-8 border-b border-slate-100">
          <div className="w-20 h-20 bg-church-100 rounded-full flex items-center justify-center">
            <UserCircle className="w-10 h-10 text-church-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">{profile.first_name} {profile.last_name}</h2>
            <p className="text-slate-500">{profile.email}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <p className="text-sm font-semibold text-slate-400 mb-1">Programme</p>
            <p className="font-medium text-slate-900">{profile.programme || 'N/A'}</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-400 mb-1">Level</p>
            <p className="font-medium text-slate-900">{profile.level || 'N/A'} Level</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-400 mb-1">Approval Status</p>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold uppercase ${
              profile.approval_status === 'approved' ? 'bg-emerald-100 text-emerald-800' : 
              profile.approval_status === 'pending' ? 'bg-amber-100 text-amber-800' : 
              'bg-red-100 text-red-800'
            }`}>
              {profile.approval_status}
            </span>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-400 mb-1">Voting Rights</p>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold uppercase ${
              profile.voting_rights ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
            }`}>
              {profile.voting_rights ? 'Enabled' : 'Disabled'}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

import { createClient } from '@/lib/supabase/server'
import { AlertCircle, Clock, CheckCircle2, AlertTriangle, Vote } from 'lucide-react'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Dashboard — NUTFS E-Voting',
}

export default async function MemberDashboardPage() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user?.id)
    .single()

  // Get current active or upcoming election
  const { data: elections } = await supabase
    .from('elections')
    .select('*')
    .in('status', ['open', 'upcoming'])
    .order('start_date', { ascending: true })
    .limit(1)

  const activeElection = elections?.[0]
  
  // Check if voted in active election
  let hasVoted = false
  if (activeElection && profile) {
    const { count } = await supabase
      .from('votes')
      .select('*', { count: 'exact', head: true })
      .eq('election_id', activeElection.id)
      .eq('user_id', profile.id)
    
    hasVoted = (count || 0) > 0
  }

  const renderStatusBanner = () => {
    if (!profile) return null

    switch (profile.approval_status) {
      case 'pending':
        return (
          <div className="bg-amber-50 border border-amber-200/60 rounded-2xl p-4 sm:p-5 flex gap-4 animate-fade-in">
            <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
              <Clock className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h3 className="font-bold text-amber-900 text-sm sm:text-base">Account Pending Verification</h3>
              <p className="text-amber-700 text-xs sm:text-sm mt-1">Your account is currently under review by the administrators. You will be notified once approved.</p>
            </div>
          </div>
        )
      case 'approved':
        return (
          <div className="bg-emerald-50 border border-emerald-200/60 rounded-2xl p-4 sm:p-5 flex gap-4 animate-fade-in">
            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h3 className="font-bold text-emerald-900 text-sm sm:text-base">Account Approved</h3>
              <p className="text-emerald-700 text-xs sm:text-sm mt-1">
                {profile.voting_rights 
                  ? "You are eligible to participate in upcoming elections." 
                  : "Your account is approved, but voting rights are currently disabled."}
              </p>
            </div>
          </div>
        )
      case 'rejected':
      case 'suspended':
        return (
          <div className="bg-red-50 border border-red-200/60 rounded-2xl p-4 sm:p-5 flex gap-4 animate-fade-in">
            <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <h3 className="font-bold text-red-900 text-sm sm:text-base">Account {profile.approval_status === 'rejected' ? 'Rejected' : 'Suspended'}</h3>
              <p className="text-red-700 text-xs sm:text-sm mt-1">Please contact the administration for more details regarding your account status.</p>
            </div>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-8">
        <h1 className="font-heading text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Welcome back, {profile?.first_name || 'Member'}
        </h1>
        <p className="text-sm text-slate-500 mt-1">Here is the latest update on elections and your account.</p>
      </div>

      <div className="space-y-6">
        {renderStatusBanner()}

        {/* Active Election Card */}
        {activeElection ? (
          <div className="bg-white border border-slate-200/60 rounded-3xl p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide mb-3 ${
                  activeElection.status === 'open' 
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/60' 
                    : 'bg-amber-50 text-amber-700 border border-amber-200/60'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${activeElection.status === 'open' ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`}></span>
                  {activeElection.status}
                </span>
                <h2 className="font-heading text-xl font-bold text-slate-900">{activeElection.title}</h2>
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
              {activeElection.status === 'open' ? (
                hasVoted ? (
                  <div className="text-center py-4">
                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                    </div>
                    <h3 className="font-bold text-slate-900">Vote Submitted Successfully</h3>
                    <p className="text-sm text-slate-500 mt-1">Thank you for participating. Results will be published once the election concludes.</p>
                  </div>
                ) : (
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                      <h3 className="font-bold text-slate-900">Election is currently open</h3>
                      <p className="text-sm text-slate-500 mt-1">Cast your vote before the deadline: {new Date(activeElection.end_date).toLocaleDateString()}</p>
                    </div>
                    {profile?.approval_status === 'approved' && profile?.voting_rights ? (
                      <Link 
                        href={`/vote?election=${activeElection.id}`}
                        className="w-full sm:w-auto inline-flex justify-center items-center px-6 py-3 rounded-full text-sm font-bold text-white bg-gradient-to-r from-church-600 to-church-500 shadow-premium hover:shadow-premium-lg transition-all"
                      >
                        <Vote className="w-4 h-4 mr-2" />
                        Enter Voting Booth
                      </Link>
                    ) : (
                      <button disabled className="w-full sm:w-auto inline-flex justify-center items-center px-6 py-3 rounded-full text-sm font-bold text-slate-400 bg-slate-100 cursor-not-allowed">
                        <AlertCircle className="w-4 h-4 mr-2" />
                        Not Eligible
                      </button>
                    )}
                  </div>
                )
              ) : (
                <div className="text-center py-4">
                  <h3 className="font-bold text-slate-900">Starts on {new Date(activeElection.start_date).toLocaleDateString()}</h3>
                  <p className="text-sm text-slate-500 mt-1">Please check back when the election opens to cast your vote.</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="bg-white border border-slate-200/60 rounded-3xl p-8 text-center shadow-sm">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-100">
              <AlertCircle className="w-8 h-8 text-slate-300" />
            </div>
            <h3 className="font-bold text-slate-900">No Active Elections</h3>
            <p className="text-sm text-slate-500 mt-1">There are currently no upcoming or open elections.</p>
          </div>
        )}
      </div>
    </div>
  )
}

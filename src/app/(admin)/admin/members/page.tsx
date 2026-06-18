'use client'

import { useEffect, useMemo, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { UserCircle, MoreVertical } from 'lucide-react'
import type { Profile } from '@/types/database'

export default function AdminMembersPage() {
  const [members, setMembers] = useState<Profile[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = useMemo(() => createClient(), [])

  const refreshMembers = () => {
    supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (data) setMembers(data)
        setLoading(false)
      })
  }

  useEffect(() => {
    supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (data) setMembers(data)
        setLoading(false)
      })
  }, [supabase])

  async function updateStatus(id: string, status: Profile['approval_status']) {
    await supabase.from('profiles').update({ approval_status: status }).eq('id', id)
    refreshMembers()
  }

  async function toggleVotingRights(id: string, current: boolean) {
    await supabase.from('profiles').update({ voting_rights: !current }).eq('id', id)
    refreshMembers()
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Members</h1>
          <p className="text-sm text-slate-500 mt-1">Manage user accounts and voting rights.</p>
        </div>
      </div>

      <div className="bg-white border border-slate-200/60 rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50/50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 font-bold text-slate-900">User</th>
                <th className="px-6 py-4 font-bold text-slate-900">Programme / Level</th>
                <th className="px-6 py-4 font-bold text-slate-900">Status</th>
                <th className="px-6 py-4 font-bold text-slate-900">Voting Rights</th>
                <th className="px-6 py-4 font-bold text-slate-900 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {members.map(member => (
                <tr key={member.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <UserCircle className="w-8 h-8 text-slate-400" />
                      <div>
                        <p className="font-bold text-slate-900">{member.first_name} {member.last_name}</p>
                        <p className="text-xs text-slate-500">{member.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-medium">{member.programme || 'N/A'}</p>
                    <p className="text-xs text-slate-500">{member.level ? `${member.level} Level` : 'N/A'}</p>
                  </td>
                  <td className="px-6 py-4">
                    <select 
                      value={member.approval_status}
                      onChange={(e) => updateStatus(member.id, e.target.value as Profile['approval_status'])}
                      className={`text-xs font-bold uppercase rounded-full px-2.5 py-1 border-0 focus:ring-0 cursor-pointer ${
                        member.approval_status === 'approved' ? 'bg-emerald-100 text-emerald-800' :
                        member.approval_status === 'pending' ? 'bg-amber-100 text-amber-800' :
                        'bg-red-100 text-red-800'
                      }`}
                    >
                      <option value="pending">Pending</option>
                      <option value="approved">Approved</option>
                      <option value="rejected">Rejected</option>
                      <option value="suspended">Suspended</option>
                    </select>
                  </td>
                  <td className="px-6 py-4">
                    <button 
                      onClick={() => toggleVotingRights(member.id, member.voting_rights)}
                      className={`text-xs font-bold uppercase rounded-full px-2.5 py-1 transition-colors ${
                        member.voting_rights 
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                          : 'bg-slate-100 text-slate-500 border border-slate-200'
                      }`}
                    >
                      {member.voting_rights ? 'Enabled' : 'Disabled'}
                    </button>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-slate-400 hover:text-church-600 rounded-lg hover:bg-church-50 transition-colors">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {members.length === 0 && !loading && (
                <tr><td colSpan={5} className="px-6 py-8 text-center text-slate-500">No members found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

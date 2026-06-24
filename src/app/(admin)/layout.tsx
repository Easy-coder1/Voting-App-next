import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { LayoutDashboard, Users, CheckSquare, UserPlus, BarChart3, LogOut } from 'lucide-react'
import { signOutAction } from '@/features/auth/actions'

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  // Verify admin role on every admin page load
  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  
  console.log('[AdminLayout] auth user:', !!user, 'authError:', authError?.message)
  
  if (!user) {
    redirect('/login')
  }
  
  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('role, email')
    .eq('id', user.id)
    .single()
  
  console.log('[AdminLayout] profile:', profile?.role, 'profileError:', profileError?.message)
  
  if (profileError || !profile) {
    redirect('/dashboard')
  }
    
  if (profile.role !== 'admin') {
    redirect('/dashboard')
  }
  const navItems = [
    { name: 'Analytics', href: '/admin', icon: LayoutDashboard },
    { name: 'Members', href: '/admin/members', icon: Users },
    { name: 'Elections', href: '/admin/elections', icon: CheckSquare },
    { name: 'Candidates', href: '/admin/candidates', icon: UserPlus },
    { name: 'Results', href: '/admin/results', icon: BarChart3 },
  ]

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Desktop Sidebar (Dark Theme) */}
      <aside className="hidden md:flex flex-col w-64 bg-slate-900 text-slate-300 sticky top-0 h-screen z-20">
        <div className="p-6">
          <Link href="/admin" className="flex items-center gap-2 mb-8">
            <img src="/images/NUTFS.png" alt="NUTFS Logo" className="h-8 w-auto rounded-lg bg-white/10 p-1" />
            <span className="text-lg font-black tracking-tight text-white font-heading">Admin Portal</span>
          </Link>

          <nav className="space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold hover:text-white hover:bg-white/10 transition-colors"
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-6">
          <form action={signOutAction}>
            <button type="submit" className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-sm font-semibold text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors">
              <LogOut className="w-5 h-5" />
              Sign Out
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 pb-20 md:pb-0 relative w-full max-w-full overflow-hidden">
        {children}
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 z-50 pb-safe">
        <div className="flex items-center justify-around p-2">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="flex flex-col items-center p-2 text-slate-400 hover:text-white"
            >
              <item.icon className="w-6 h-6 mb-1" />
              <span className="text-[10px] font-bold">{item.name}</span>
            </Link>
          ))}
          <form action={signOutAction} className="flex flex-col items-center">
            <button type="submit" className="flex flex-col items-center p-2 text-red-400 hover:text-red-300">
              <LogOut className="w-6 h-6 mb-1" />
              <span className="text-[10px] font-bold">Log Out</span>
            </button>
          </form>
        </div>
      </nav>
    </div>
  )
}

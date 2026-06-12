import Link from 'next/link'
import { LayoutDashboard, Vote, User, LogOut, CheckSquare } from 'lucide-react'
import { signOutAction } from '@/features/auth/actions'

export default function MemberLayout({ children }: { children: React.ReactNode }) {
  const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Elections', href: '/elections', icon: CheckSquare },
    { name: 'Profile', href: '/profile', icon: User },
  ]

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200/60 sticky top-0 h-screen z-20">
        <div className="p-6">
          <Link href="/dashboard" className="flex items-center gap-2 mb-8">
            <img src="/images/NUTFS.png" alt="NUTFS Logo" className="h-8 w-auto rounded-lg shadow-sm bg-white p-0.5" />
            <span className="text-lg font-black tracking-tight font-heading bg-gradient-to-r from-church-700 to-church-500 bg-clip-text text-transparent">NUTFS</span>
          </Link>

          <nav className="space-y-1.5">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-slate-500 hover:text-church-600 hover:bg-church-50 transition-colors"
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-6">
          <form action={signOutAction}>
            <button type="submit" className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-sm font-semibold text-red-500 hover:bg-red-50 transition-colors">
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
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200/60 z-50 pb-safe">
        <div className="flex items-center justify-around p-2">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="flex flex-col items-center p-2 text-slate-500 hover:text-church-600"
            >
              <item.icon className="w-6 h-6 mb-1" />
              <span className="text-[10px] font-bold">{item.name}</span>
            </Link>
          ))}
          <form action={signOutAction} className="flex flex-col items-center">
            <button type="submit" className="flex flex-col items-center p-2 text-slate-500 hover:text-red-500">
              <LogOut className="w-6 h-6 mb-1" />
              <span className="text-[10px] font-bold">Log Out</span>
            </button>
          </form>
        </div>
      </nav>
    </div>
  )
}

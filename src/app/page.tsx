import Link from 'next/link'
import { ShieldCheck, UserCheck, Activity, Search } from 'lucide-react'

export default function LandingPage() {
  return (
    <>
      {/* Ambient Backdrop Glows */}
      <div className="glow-aura w-[400px] h-[400px] bg-church-200/40 top-[-120px] right-[-80px] animate-glow-pulse"></div>
      <div className="glow-aura w-[300px] h-[300px] bg-violet-200/30 bottom-[80px] left-[-120px] animate-glow-pulse" style={{ animationDelay: '-3s' }}></div>
      <div className="glow-aura w-[250px] h-[250px] bg-gold-200/20 top-[40%] left-[30%] animate-glow-pulse" style={{ animationDelay: '-5s' }}></div>

      {/* Skip to content (a11y) */}
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-church-600 focus:text-white focus:px-4 focus:py-2 focus:rounded-lg">Skip to content</a>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link href="/" className="flex items-center space-x-2.5">
              <img src="/images/NUTFS.png" alt="NUTFS Logo" className="h-8 w-auto rounded-lg shadow-sm bg-white p-0.5" />
              <span className="text-lg font-black tracking-tight font-heading bg-gradient-to-r from-church-700 to-church-500 bg-clip-text text-transparent hidden sm:inline">NUTFS E‑Voting</span>
            </Link>
            <div className="flex items-center space-x-3">
              <Link href="/login" className="text-slate-600 hover:text-church-600 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 hover:bg-church-50">Login</Link>
              <Link href="/register" className="bg-gradient-to-r from-church-600 to-church-500 hover:from-church-500 hover:to-church-400 text-white px-5 py-2 rounded-full text-sm font-bold shadow-premium hover:shadow-premium-lg transition-all duration-300 active:scale-95">Register</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main id="main" className="flex-grow relative z-10">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-20 sm:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* Left: Copy + CTAs */}
            <div className="text-center lg:text-left animate-fade-in">
              <div className="inline-flex items-center gap-2 bg-church-50 border border-church-200/60 text-church-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                <span className="w-2 h-2 rounded-full bg-church-500 animate-pulse"></span>
                Secure E-Voting Platform
              </div>

              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.08]">
                Secure & Transparent <br />
                <span className="bg-gradient-to-r from-church-600 via-church-500 to-violet-500 bg-clip-text text-transparent">NUTFS Elections</span>
              </h1>

              <p className="mt-6 text-lg text-slate-500 leading-relaxed max-w-lg mx-auto lg:mx-0">
                Participate in our secure digital voting process. Your voice shapes our leadership — from anywhere, on any device.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mt-8 justify-center lg:justify-start">
                <Link href="/register" className="inline-flex justify-center items-center px-8 py-4 rounded-full text-base font-bold text-white bg-gradient-to-r from-church-600 to-church-500 hover:from-church-500 hover:to-church-400 shadow-premium hover:shadow-premium-lg transition-all duration-300 active:scale-95">
                  Get Started Free
                </Link>
                <Link href="/login" className="inline-flex justify-center items-center px-8 py-4 border border-slate-200 rounded-full text-base font-bold text-slate-700 bg-white hover:bg-slate-50 hover:border-slate-300 transition-all duration-300 active:scale-95">
                  I have an account
                </Link>
              </div>
            </div>

            {/* Right: Visual Card */}
            <div className="relative animate-fade-in" style={{ animationDelay: '0.15s' }}>
              <div className="bg-white border border-slate-200/60 rounded-3xl shadow-soft-lg p-6 sm:p-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-church-500 via-violet-400 to-church-400"></div>

                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-church-50 flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-church-600" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">Active Election</p>
                    <p className="text-xs text-slate-400 font-medium">Closes in 3d 14h 22m</p>
                  </div>
                  <span className="ml-auto inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-100 px-2.5 py-0.5 rounded-full text-xs font-bold uppercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    Open
                  </span>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 p-3 rounded-xl border border-church-200 bg-church-50/50">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-church-500 to-violet-500 flex items-center justify-center text-white text-xs font-bold">JA</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-slate-900 truncate">Candidate A</p>
                      <p className="text-xs text-slate-400">President</p>
                    </div>
                    <div className="w-6 h-6 rounded-full border-2 border-church-500 bg-church-500 flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-xl border border-slate-200">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white text-xs font-bold">OB</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-slate-900 truncate">Candidate B</p>
                      <p className="text-xs text-slate-400">President</p>
                    </div>
                    <div className="w-6 h-6 rounded-full border-2 border-slate-300"></div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs font-semibold text-slate-400 mb-2">
                  <span>Progress</span>
                  <span>2 / 4 positions</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-church-500 to-violet-400 rounded-full" style={{ width: '50%' }}></div>
                </div>
              </div>

              <div className="absolute -top-3 -right-3 sm:top-4 sm:-right-4 bg-white border border-slate-200 rounded-2xl shadow-soft px-4 py-2.5 flex items-center gap-2">
                <span className="text-xl">🗳️</span>
                <div>
                  <p className="text-xs font-bold text-slate-900">1,247 votes</p>
                  <p className="text-[10px] text-slate-400 font-medium">cast & counting</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Strip */}
        <section className="border-y border-slate-200/60 bg-white/60 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-church-50 flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="w-4.5 h-4.5 text-church-600" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">End‑to‑End</p>
                  <p className="text-[10px] text-slate-400 font-medium">Encrypted</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-emerald-50 flex items-center justify-center flex-shrink-0">
                  <UserCheck className="w-4.5 h-4.5 text-emerald-600" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Verified</p>
                  <p className="text-[10px] text-slate-400 font-medium">Voters Only</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-amber-50 flex items-center justify-center flex-shrink-0">
                  <Activity className="w-4.5 h-4.5 text-amber-600" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Real‑Time</p>
                  <p className="text-[10px] text-slate-400 font-medium">Tally</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-violet-50 flex items-center justify-center flex-shrink-0">
                  <Search className="w-4.5 h-4.5 text-violet-600" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Audit</p>
                  <p className="text-[10px] text-slate-400 font-medium">Trail Included</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="sm:col-span-2 lg:col-span-1">
              <Link href="/" className="flex items-center gap-2 mb-4">
                <img src="/images/NUTFS.png" alt="NUTFS Logo" className="h-8 w-auto rounded-lg bg-white/10 p-1" />
                <span className="text-base font-black text-white tracking-tight">NUTFS E‑Voting</span>
              </Link>
              <p className="text-sm leading-relaxed max-w-xs">A secure, transparent platform for NUTFS members to participate in democratic elections.</p>
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Product</h4>
              <ul className="space-y-2.5 text-sm">
                <li><Link href="/register" className="hover:text-white transition-colors">Register to Vote</Link></li>
                <li><Link href="/login" className="hover:text-white transition-colors">Sign In</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Support</h4>
              <ul className="space-y-2.5 text-sm">
                <li><a href="mailto:support@nutfs.org" className="hover:text-white transition-colors">Contact Support</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Contact</h4>
              <ul className="space-y-2.5 text-sm">
                <li><a href="mailto:support@nutfs.org" className="hover:text-white transition-colors">support@nutfs.org</a></li>
                <li><span>NUTFS Headquarters</span></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-xs text-slate-500">&copy; 2026 NUTFS E‑Voting System. All rights reserved.</p>
            <p className="text-xs text-slate-600">Built with ❤️ for democracy</p>
          </div>
        </div>
      </footer>
    </>
  )
}

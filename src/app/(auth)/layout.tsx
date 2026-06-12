import Image from 'next/image'
import Link from 'next/link'
import { Shield, Zap, Lock } from 'lucide-react'

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen relative overflow-x-hidden">
      {/* Ambient Backdrop Glows */}
      <div className="glow-aura w-[350px] h-[350px] bg-church-200/40 top-[-100px] right-[-80px] animate-glow-pulse"></div>
      <div className="glow-aura w-[280px] h-[280px] bg-violet-200/30 bottom-[0px] left-[-80px] animate-glow-pulse" style={{ animationDelay: '-3s' }}></div>

      <div className="flex flex-1 relative z-10">
        {/* Left: Brand panel (desktop only) */}
        <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-church-600 via-church-700 to-violet-800 items-center justify-center p-12 relative overflow-hidden">
          {/* Decorative orbs */}
          <div className="absolute w-[400px] h-[400px] rounded-full bg-white/5 top-[-80px] left-[-80px]"></div>
          <div className="absolute w-[300px] h-[300px] rounded-full bg-white/5 bottom-[-60px] right-[-60px]"></div>

          <div className="relative z-10 max-w-md text-center text-white">
            <img src="/images/NUTFS.png" alt="NUTFS Logo" className="h-20 w-auto mx-auto mb-8 rounded-2xl bg-white/10 p-3 backdrop-blur-sm" />
            <h1 className="font-heading text-3xl font-black leading-tight mb-4">
              Welcome to<br />NUTFS E‑Voting
            </h1>
            <p className="text-church-200 text-base leading-relaxed mb-8">
              Participate in secure, transparent elections. It takes less than a minute to get started and cast your ballot.
            </p>
            <div className="flex items-center justify-center gap-6 text-sm text-church-200/80">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Secure
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4" />
                Fast
              </div>
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4" />
                Private
              </div>
            </div>
          </div>
        </div>

        {/* Right: Form area */}
        <div className="flex-1 flex items-center justify-center px-4 sm:px-8 py-10 sm:py-16">
          {children}
        </div>
      </div>
    </div>
  )
}

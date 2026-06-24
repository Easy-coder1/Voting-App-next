import Link from 'next/link'
import { MailCheck } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Verify Email — NUTFS E-Voting',
}

export default function VerifyEmailPage() {
  return (
    <div className="w-full max-w-md text-center animate-fade-in">
      <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-emerald-100 mb-6">
        <MailCheck className="h-10 w-10 text-emerald-600" />
      </div>
      
      <h2 className="font-heading text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-4">
        Check your email
      </h2>
      
      <p className="text-slate-500 mb-8">
        We&apos;ve sent a verification link to your email address. Please click the link to verify your account and continue.
      </p>

      <Link 
        href="/login"
        className="inline-flex justify-center items-center py-4 px-8 rounded-full text-base font-bold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 transition-all duration-300"
      >
        Return to Login
      </Link>
    </div>
  )
}

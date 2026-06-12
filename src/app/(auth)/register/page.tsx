import { RegisterForm } from '@/features/auth/components/register-form'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Register — NUTFS E-Voting',
}

export default function RegisterPage() {
  return (
    <div className="w-full max-w-md animate-fade-in">
      {/* Mobile logo */}
      <div className="flex justify-center mb-6 lg:hidden">
        <Link href="/" className="flex items-center gap-2">
          <img src="/images/NUTFS.png" alt="NUTFS Logo" className="h-12 w-auto rounded-xl shadow-sm bg-white p-1 border border-slate-200/50" />
        </Link>
      </div>

      {/* Back link */}
      <Link href="/" className="inline-flex items-center text-sm font-semibold text-slate-400 hover:text-slate-700 transition-colors mb-6">
        <ChevronLeft className="mr-1 w-4 h-4" />
        Back to Home
      </Link>

      <div>
        <h2 className="font-heading text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Create Account</h2>
        <p className="mt-2 text-sm text-slate-500">
          Already registered?{' '}
          <Link href="/login" className="font-bold text-church-600 hover:text-church-500 transition-colors">Sign in</Link>
        </p>
      </div>

      <RegisterForm />
    </div>
  )
}

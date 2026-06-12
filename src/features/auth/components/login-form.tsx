'use client'

import { useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { loginSchema, type LoginFormData } from '../schemas'
import { loginAction } from '../actions'
import { Eye, EyeOff, Loader2, AlertCircle } from 'lucide-react'

export function LoginForm() {
  const [error, setError] = useState<string | null>(null)
  const [showPassword, setShowPassword] = useState(false)
  const [isPending, startTransition] = useTransition()
  
  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = (data: LoginFormData) => {
    setError(null)
    startTransition(async () => {
      const result = await loginAction(data)
      if (result?.error) {
        setError(result.error)
      }
    })
  }

  return (
    <div className="w-full max-w-md animate-fade-in">
      {error && (
        <div className="rounded-2xl p-4 mt-6 border border-red-500/60 bg-red-50 text-red-700 transition-all duration-300 text-sm font-semibold">
          <div className="flex items-center space-x-2.5">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <div className="flex-1"><p className="leading-snug">{error}</p></div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
        <div>
          <div className="relative">
            <input 
              {...register('email')}
              id="email-address" 
              type="email" 
              autoComplete="email" 
              placeholder=" " 
              className={`premium-input peer ${errors.email ? 'field-error' : ''}`}
            />
            <label htmlFor="email-address" className="absolute text-sm text-slate-400 duration-300 transform -translate-y-4 scale-75 top-5 z-10 origin-[0] left-5 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4 peer-focus:text-church-600 peer-focus:font-semibold peer-not-placeholder-shown:text-church-600 peer-not-placeholder-shown:font-semibold bg-transparent">
              Email address
            </label>
          </div>
          {errors.email && <p className="field-error-text">{errors.email.message}</p>}
        </div>

        <div>
          <div className="relative">
            <input 
              {...register('password')}
              id="password" 
              type={showPassword ? 'text' : 'password'} 
              autoComplete="current-password" 
              placeholder=" " 
              className={`premium-input peer pr-12 ${errors.password ? 'field-error' : ''}`}
            />
            <label htmlFor="password" className="absolute text-sm text-slate-400 duration-300 transform -translate-y-4 scale-75 top-5 z-10 origin-[0] left-5 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4 peer-focus:text-church-600 peer-focus:font-semibold peer-not-placeholder-shown:text-church-600 peer-not-placeholder-shown:font-semibold bg-transparent">
              Password
            </label>
            <button 
              type="button" 
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 transition-colors" 
              aria-label="Toggle password visibility" 
              tabIndex={-1}
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
          {errors.password && <p className="field-error-text">{errors.password.message}</p>}
          <div className="flex justify-end mt-1.5">
            <a href="#" className="text-xs font-semibold text-slate-400 hover:text-church-600 transition-colors">Forgot password?</a>
          </div>
        </div>

        <button 
          type="submit" 
          disabled={isPending}
          className="w-full flex justify-center items-center py-4 px-6 rounded-full text-base font-bold text-white bg-gradient-to-r from-church-600 to-church-500 hover:from-church-500 hover:to-church-400 shadow-premium hover:shadow-premium-lg transition-all duration-300 active:scale-95 mt-2 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          <span>Sign In</span>
          {isPending && <Loader2 className="w-5 h-5 ml-2 animate-spin" />}
        </button>
      </form>
    </div>
  )
}

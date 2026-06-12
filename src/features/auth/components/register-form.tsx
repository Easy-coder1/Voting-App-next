'use client'

import { useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { registerSchema, type RegisterFormData } from '../schemas'
import { registerAction } from '../actions'
import { Eye, EyeOff, Loader2, AlertCircle } from 'lucide-react'

export function RegisterForm() {
  const [error, setError] = useState<string | null>(null)
  const [showPassword, setShowPassword] = useState(false)
  const [showVerifyPassword, setShowVerifyPassword] = useState(false)
  const [isPending, startTransition] = useTransition()
  
  const { register, handleSubmit, watch, formState: { errors } } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  })

  const passwordValue = watch('password')
  const verifyPasswordValue = watch('verifyPassword')

  const getPasswordStrength = (pw: string) => {
    if (!pw) return null
    let score = 0
    if (pw.length >= 6) score++
    if (pw.length >= 10) score++
    if (/[A-Z]/.test(pw)) score++
    if (/[0-9]/.test(pw)) score++
    if (/[^A-Za-z0-9]/.test(pw)) score++
    return score
  }

  const strengthScore = getPasswordStrength(passwordValue || '')
  
  const onSubmit = (data: RegisterFormData) => {
    setError(null)
    startTransition(async () => {
      const result = await registerAction(data)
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
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="relative">
              <input {...register('firstName')} id="first-name" type="text" placeholder=" " className={`premium-input peer ${errors.firstName ? 'field-error' : ''}`} />
              <label htmlFor="first-name" className="absolute text-sm text-slate-400 duration-300 transform -translate-y-4 scale-75 top-5 z-10 origin-[0] left-5 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4 peer-focus:text-church-600 peer-focus:font-semibold peer-not-placeholder-shown:text-church-600 peer-not-placeholder-shown:font-semibold bg-transparent">First Name</label>
            </div>
            {errors.firstName && <p className="field-error-text">{errors.firstName.message}</p>}
          </div>
          <div>
            <div className="relative">
              <input {...register('lastName')} id="last-name" type="text" placeholder=" " className={`premium-input peer ${errors.lastName ? 'field-error' : ''}`} />
              <label htmlFor="last-name" className="absolute text-sm text-slate-400 duration-300 transform -translate-y-4 scale-75 top-5 z-10 origin-[0] left-5 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4 peer-focus:text-church-600 peer-focus:font-semibold peer-not-placeholder-shown:text-church-600 peer-not-placeholder-shown:font-semibold bg-transparent">Last Name</label>
            </div>
            {errors.lastName && <p className="field-error-text">{errors.lastName.message}</p>}
          </div>
        </div>

        <div>
          <div className="relative">
            <input {...register('otherName')} id="other-name" type="text" placeholder=" " className="premium-input peer" />
            <label htmlFor="other-name" className="absolute text-sm text-slate-400 duration-300 transform -translate-y-4 scale-75 top-5 z-10 origin-[0] left-5 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4 peer-focus:text-church-600 peer-focus:font-semibold peer-not-placeholder-shown:text-church-600 peer-not-placeholder-shown:font-semibold bg-transparent">Other Name (Optional)</label>
          </div>
        </div>

        <div>
          <div className="relative">
            <input {...register('email')} id="email" type="email" autoComplete="email" placeholder=" " className={`premium-input peer ${errors.email ? 'field-error' : ''}`} />
            <label htmlFor="email" className="absolute text-sm text-slate-400 duration-300 transform -translate-y-4 scale-75 top-5 z-10 origin-[0] left-5 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4 peer-focus:text-church-600 peer-focus:font-semibold peer-not-placeholder-shown:text-church-600 peer-not-placeholder-shown:font-semibold bg-transparent">Email Address</label>
          </div>
          {errors.email && <p className="field-error-text">{errors.email.message}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="relative">
              <input {...register('programme')} id="programme" type="text" placeholder=" " className={`premium-input peer ${errors.programme ? 'field-error' : ''}`} />
              <label htmlFor="programme" className="absolute text-sm text-slate-400 duration-300 transform -translate-y-4 scale-75 top-5 z-10 origin-[0] left-5 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4 peer-focus:text-church-600 peer-focus:font-semibold peer-not-placeholder-shown:text-church-600 peer-not-placeholder-shown:font-semibold bg-transparent">Programme</label>
            </div>
            {errors.programme && <p className="field-error-text">{errors.programme.message}</p>}
          </div>
          <div>
            <div className="relative">
              <select {...register('level')} id="level" className={`premium-input peer text-slate-900 ${errors.level ? 'field-error' : ''}`}>
                <option value="">Select Level</option>
                <option value="100">100 Level</option>
                <option value="200">200 Level</option>
                <option value="300">300 Level</option>
                <option value="400">400 Level</option>
                <option value="500">500 Level</option>
              </select>
            </div>
            {errors.level && <p className="field-error-text">{errors.level.message}</p>}
          </div>
        </div>

        <div>
          <div className="relative">
            <input 
              {...register('password')}
              id="password" 
              type={showPassword ? 'text' : 'password'} 
              autoComplete="new-password" 
              placeholder=" " 
              className={`premium-input peer pr-12 ${errors.password ? 'field-error' : ''}`}
            />
            <label htmlFor="password" className="absolute text-sm text-slate-400 duration-300 transform -translate-y-4 scale-75 top-5 z-10 origin-[0] left-5 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4 peer-focus:text-church-600 peer-focus:font-semibold peer-not-placeholder-shown:text-church-600 peer-not-placeholder-shown:font-semibold bg-transparent">Create Password</label>
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600">
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
          {errors.password && <p className="field-error-text">{errors.password.message}</p>}
          
          {/* Password Strength */}
          {passwordValue && strengthScore !== null && (
            <div className="mt-2 text-xs font-medium">
              <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div className={`h-full rounded-full transition-all duration-300 ${strengthScore <= 1 ? 'w-1/4 bg-red-500' : strengthScore === 2 ? 'w-2/4 bg-amber-500' : strengthScore <= 4 ? 'w-3/4 bg-emerald-400' : 'w-full bg-emerald-500'}`}></div>
              </div>
              <p className={`mt-1 ${strengthScore <= 1 ? 'text-red-500' : strengthScore === 2 ? 'text-amber-500' : 'text-emerald-500'}`}>
                {strengthScore <= 1 ? 'Weak' : strengthScore === 2 ? 'Fair' : strengthScore <= 4 ? 'Good' : 'Strong'}
              </p>
            </div>
          )}
        </div>

        <div>
          <div className="relative">
            <input 
              {...register('verifyPassword')}
              id="verify-password" 
              type={showVerifyPassword ? 'text' : 'password'} 
              autoComplete="new-password" 
              placeholder=" " 
              className={`premium-input peer pr-12 ${errors.verifyPassword ? 'field-error' : ''}`}
            />
            <label htmlFor="verify-password" className="absolute text-sm text-slate-400 duration-300 transform -translate-y-4 scale-75 top-5 z-10 origin-[0] left-5 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4 peer-focus:text-church-600 peer-focus:font-semibold peer-not-placeholder-shown:text-church-600 peer-not-placeholder-shown:font-semibold bg-transparent">Verify Password</label>
            <button type="button" onClick={() => setShowVerifyPassword(!showVerifyPassword)} className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600">
              {showVerifyPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
          {errors.verifyPassword && <p className="field-error-text">{errors.verifyPassword.message}</p>}
          
          {verifyPasswordValue && (
            <p className={`mt-1.5 text-xs font-semibold ${passwordValue === verifyPasswordValue ? 'text-emerald-500' : 'text-red-500'}`}>
              {passwordValue === verifyPasswordValue ? '✓ Passwords match' : '✗ Passwords do not match'}
            </p>
          )}
        </div>

        <button 
          type="submit" 
          disabled={isPending}
          className="w-full flex justify-center items-center py-4 px-6 rounded-full text-base font-bold text-white bg-gradient-to-r from-church-600 to-church-500 hover:from-church-500 hover:to-church-400 shadow-premium hover:shadow-premium-lg transition-all duration-300 active:scale-95 mt-2 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          <span>Complete Registration</span>
          {isPending && <Loader2 className="w-5 h-5 ml-2 animate-spin" />}
        </button>
      </form>
    </div>
  )
}

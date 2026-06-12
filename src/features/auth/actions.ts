'use server'

import { createClient } from '@/lib/supabase/server'
import { loginSchema, registerSchema, type LoginFormData, type RegisterFormData } from './schemas'
import { redirect } from 'next/navigation'

export async function loginAction(data: LoginFormData) {
  const result = loginSchema.safeParse(data)
  
  if (!result.success) {
    return { error: 'Invalid form data' }
  }

  const supabase = await createClient()
  
  const { error, data: authData } = await supabase.auth.signInWithPassword({
    email: result.data.email,
    password: result.data.password,
  })

  if (error) {
    return { error: error.message }
  }

  // Determine user role and redirect
  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', authData.user.id)
    .single()

  const role = profile?.role || 'member'
  
  if (role === 'admin') {
    redirect('/admin')
  } else {
    redirect('/dashboard')
  }
}

export async function registerAction(data: RegisterFormData) {
  const result = registerSchema.safeParse(data)
  
  if (!result.success) {
    return { error: 'Invalid form data' }
  }

  const supabase = await createClient()
  
  const { error } = await supabase.auth.signUp({
    email: result.data.email,
    password: result.data.password,
    options: {
      data: {
        first_name: result.data.firstName,
        last_name: result.data.lastName,
        other_name: result.data.otherName || null,
        programme: result.data.programme,
        level: result.data.level,
      },
    },
  })

  if (error) {
    return { error: error.message }
  }

  redirect('/verify-email')
}

export async function signOutAction() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/login')
}

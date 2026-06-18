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
  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('role, email')
    .eq('id', authData.user.id)
    .single()

  // If profile doesn't exist, try to create it
  if (profileError || !profile) {
    const userEmail = authData.user.email || result.data.email
    // Try to create the profile with upsert (won't fail if it already exists)
    await supabase.from('profiles').upsert({
      id: authData.user.id,
      email: userEmail,
      first_name: authData.user.user_metadata?.first_name || '',
      last_name: authData.user.user_metadata?.last_name || '',
      role: 'member',
      approval_status: 'pending',
      voting_rights: false,
    }).maybeSingle()
    
    // If a specific admin email, check for it
    if (userEmail && ['admin@nutfs.org', 'samuel@gmail.com'].includes(userEmail.toLowerCase())) {
      await supabase.from('profiles').update({ role: 'admin' }).eq('id', authData.user.id)
      const url = new URL('/admin', process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000')
      redirect('/admin')
    }
    
    redirect('/dashboard')
  }

  const role = profile.role || 'member'
  
  // If profile exists but role is 'member', check if this is an admin email anyway
  if (role === 'member') {
    const userEmail = authData.user.email || result.data.email
    if (userEmail && ['admin@nutfs.org', 'samuel@gmail.com'].includes(userEmail.toLowerCase())) {
      // Upgrade to admin
      await supabase.from('profiles').update({ role: 'admin' }).eq('id', authData.user.id)
      redirect('/admin')
    }
  }
  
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

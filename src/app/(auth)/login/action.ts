"use server";

import { signIn } from '@/services/auth-service';
import { redirect } from 'next/navigation';

export async function loginAction(formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  const { user, error } = await signIn(email, password);

  if (error) {
    // In a real app you would surface this error to the UI
    console.error('Login error:', error.message);
    return { error: error.message };
  }

  // Successful login – redirect to member dashboard
  redirect('/member/dashboard');
}

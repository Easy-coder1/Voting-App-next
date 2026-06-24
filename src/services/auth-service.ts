import { supabase } from '@/lib/supabaseClient';

export interface AuthUser {
  id: string;
  email?: string;
}

export interface AuthResult {
  user: AuthUser | null;
  error: Error | null;
}

// Sign up a new user
export async function signUp(
  email: string,
  password: string
): Promise<AuthResult> {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });

  return {
    user: data.user ? { id: data.user.id, email: data.user.email } : null,
    error: error,
  };
}

// Sign in an existing user
export async function signIn(
  email: string,
  password: string
): Promise<AuthResult> {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  return {
    user: data.user ? { id: data.user.id, email: data.user.email } : null,
    error: error,
  };
}

// Sign out the current user
export async function signOut(): Promise<void> {
  await supabase.auth.signOut();
}

// Get the current authenticated user
export async function getCurrentUser(): Promise<AuthUser | null> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return user ? { id: user.id, email: user.email ?? undefined } : null;
}
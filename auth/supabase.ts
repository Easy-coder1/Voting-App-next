import { createClient } from '@supabase/nextjs-js';
import { SupabaseClient } from '@supabase/nextjs-js';

interface AppEnv {
  SUPABASE_URL: string;
  SUPABASE_KEY: string;
}

const supabase = createClient<SupabaseClient>(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '');

export default supabase;

export type SupabaseAuth = ReturnType<typeof supabase.auth.operations>;

const signIn = async (email: string, password: string) => {
  return supabase.auth.signInWithPassword({ email, password });
};

export { signIn, supabase };
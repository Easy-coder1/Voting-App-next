import { signUp } from '@/services/auth-service';
import { NextResponse } from 'next/server';
export async function POST(request: Request) {
  const { email, password } = await request.json();

  const { user, error } = await signUp(email, password);

  if (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 400 }
    );
  }

  return NextResponse.json({ user });
}
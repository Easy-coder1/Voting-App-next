import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
})

export type LoginFormData = z.infer<typeof loginSchema>

export const registerSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  otherName: z.string().optional(),
  email: z.string().email('Please enter a valid email address'),
  programme: z.string().min(2, 'Programme must be at least 2 characters'),
  level: z.string().min(1, 'Level is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  verifyPassword: z.string().min(6, 'Please verify your password'),
}).refine((data) => data.password === data.verifyPassword, {
  message: "Passwords don't match",
  path: ['verifyPassword'],
})

export type RegisterFormData = z.infer<typeof registerSchema>

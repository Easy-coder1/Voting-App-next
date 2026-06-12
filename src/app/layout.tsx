import type { Metadata } from 'next'
import { Inter, Outfit } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'NUTFS E-Voting System',
  description: 'Secure, transparent digital voting for NUTFS members. Participate in elections from anywhere.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body className="bg-slate-50 flex flex-col min-h-screen relative overflow-x-hidden font-sans antialiased text-slate-900 selection:bg-church-200 selection:text-church-900">
        {children}
      </body>
    </html>
  )
}

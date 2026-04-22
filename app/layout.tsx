import type { Metadata } from 'next'
import { Space_Mono } from 'next/font/google'
import './globals.css'

const spaceMono = Space_Mono({
  variable: '--font-space-mono',
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'PRMAP — Puerto Rico Incident Monitor',
  description: 'Real-time tactical incident monitoring dashboard for Puerto Rico',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceMono.variable} h-full`}>
      <body className="h-full" style={{ fontFamily: 'var(--font-space-mono), monospace' }}>
        {children}
      </body>
    </html>
  )
}

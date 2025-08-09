import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin', 'cyrillic'] })

export const metadata: Metadata = {
  title: 'Пластичний хірург | Візитна картка',
  description: 'Професійний пластичний хірург - консультації та операції',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="uk">
      <body className={inter.className}>
        <main className="min-h-screen" style={{ backgroundColor: '#c9e7ed' }}>
          {children}
        </main>
      </body>
    </html>
  )
}
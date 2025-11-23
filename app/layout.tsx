import type { Metadata } from 'next'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'TSL - Taronno Super League 2024',
  description: 'Official website of Taronno Super League - Experience the thrill of 7-over cricket tournament organized by JuboShomaj',
  keywords: 'TSL, Taronno Super League, Cricket, Tournament, JuboShomaj, 7-over cricket',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}

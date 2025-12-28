import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Agent IA - Opportunités d\'Affaires IT',
  description: 'Agent intelligent pour découvrir les opportunités d\'affaires en informatique',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}

import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MacroKitchen - Meal Prep Calculator',
  description: 'Calculate macros, scale recipes, and track meal prep costs with precision.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
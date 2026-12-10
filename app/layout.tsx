import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Letters.Postbox',
  description: 'A quiet container for thoughts.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-serif antialiased bg-[#FAF8F5] text-[#2B2927] min-h-screen">
        {children}
      </body>
    </html>
  )
}

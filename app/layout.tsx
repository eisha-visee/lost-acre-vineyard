import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Instrument_Serif, Lato } from 'next/font/google'
import './globals.css'

const instrument = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
})

const lato = Lato({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-lato',
})

export const metadata: Metadata = {
  title: 'Lost Acres Vineyard + Mercato | North Granby, Connecticut',
  description:
    'A little taste of the Mediterranean in the hills of North Granby, Connecticut. Wine tastings, a curated Mercato, and a seasonal pick-your-own flower farm.',
}

export const viewport: Viewport = {
  themeColor: '#F7F4EE',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${instrument.variable} ${lato.variable} bg-background`}>
      <body className="font-sans antialiased selection:bg-cabernet selection:text-limestone">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

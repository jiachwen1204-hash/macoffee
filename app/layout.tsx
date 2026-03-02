import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Macoffee | Premium Coffee Subscription',
  description: 'Experience the world\'s finest curated coffee beans delivered to your door. Monthly selections from award-winning roasters.',
  keywords: 'coffee subscription, premium coffee, curated coffee, beans delivery',
  authors: [{ name: 'Macoffee' }],
  openGraph: {
    title: 'Macoffee | Premium Coffee Subscription',
    description: 'Experience the world\'s finest curated coffee beans delivered to your door.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Macoffee | Premium Coffee Subscription',
    description: 'Experience the world\'s finest curated coffee beans delivered to your door.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-surface text-content-primary font-body antialiased">
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  )
}

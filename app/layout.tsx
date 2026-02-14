import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { LanguageProvider } from '@/contexts/LanguageContext'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  title: {
    default: 'Moduel Tech - Jouw betrouwbare IT-partner in Nederland',
    template: '%s | Moduel Tech'
  },
  description: 'Moduel Tech biedt managed hosting, cloud-oplossingen, applicatieontwikkeling en IT-support. Wij zorgen voor stabiliteit, beveiliging en schaalbaarheid zodat u zich kunt richten op uw bedrijf.',
  keywords: ['IT-beheer', 'managed hosting', 'cloud-oplossingen', 'AWS', 'cybersecurity', 'applicatieontwikkeling', 'IT-support', 'Nederland'],
  authors: [{ name: 'Moduel Tech' }],
  openGraph: {
    type: 'website',
    locale: 'nl_NL',
    siteName: 'Moduel Tech',
    title: 'Moduel Tech - Jouw betrouwbare IT-partner in Nederland',
    description: 'Moduel Tech biedt managed hosting, cloud-oplossingen, applicatieontwikkeling en IT-support. Stabiliteit, beveiliging en schaalbaarheid voor uw bedrijf.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Moduel Tech - Jouw betrouwbare IT-partner in Nederland',
    description: 'Managed hosting, cloud-oplossingen en IT-support voor Nederlandse bedrijven.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="nl" className="dark scroll-smooth">
      <body className={inter.variable}>
        <LanguageProvider>
          <Navigation />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  )
}

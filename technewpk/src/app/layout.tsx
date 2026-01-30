import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

// Note: Inter Tight is loaded via CSS import since next/font doesn't support it directly

export const metadata: Metadata = {
  title: {
    default: 'TechNews pk — Pakistan\'s Tech Opportunities, Daily',
    template: '%s | TechNews pk',
  },
  description: 'A digital newspaper for Pakistan\'s tech community. Hackathons, events, scholarships, grants, conferences, and courses — all in one place.',
  keywords: ['hackathons pakistan', 'tech scholarships pakistan', 'tech events lahore', 'tech events karachi', 'tech opportunities pakistan'],
  authors: [{ name: 'TechNews pk' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://technewpk.com',
    siteName: 'TechNews pk',
    title: 'TechNews pk — Pakistan\'s Tech Opportunities, Daily',
    description: 'A digital newspaper for Pakistan\'s tech community. Hackathons, events, scholarships, grants, conferences, and courses — all in one place.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TechNews pk — Pakistan\'s Tech Opportunities, Daily',
    description: 'A digital newspaper for Pakistan\'s tech community.',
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
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;700;800&family=Inter:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white">
        <div className="site-shell min-h-screen flex flex-col">
          <Header />
          <main className="flex-1 bg-bg-light">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  )
}

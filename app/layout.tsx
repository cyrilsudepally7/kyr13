import type { Metadata } from 'next'
import { siteConfig } from '@/lib/content'
import { Navbar } from '@/components/ui/Navbar'
import { Footer } from '@/components/ui/Footer'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: 'We build AI automations, high-converting websites, and email systems that work together to grow your business on autopilot.',
  keywords: ['AI growth', 'AI automation', 'website development', 'email campaigns', 'business automation'],
  authors: [{ name: siteConfig.name }],
  icons: {
    icon: '/favicon.png',
    apple: '/favicon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: 'AI Growth systems that automate, convert, and scale your business.',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.name,
    description: 'AI Growth systems that automate, convert, and scale your business.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-[#050505] text-white antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}

import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'VeneerOS - The Veneer Revenue Operating System | KYR Scaling',
  description: 'VeneerOS is the operating system for veneer revenue. Capture every lead, convert more consults, and turn happy patients into 5-star reviews—automatically. Built for veneer-focused cosmetic dental clinics.',
  keywords: ['VeneerOS', 'veneer automation', 'dental automation', 'cosmetic dentistry', 'veneer leads', 'dental marketing', 'patient reviews', 'dental CRM'],
  openGraph: {
    title: 'VeneerOS - The Veneer Revenue Operating System',
    description: 'Capture every lead, convert more consults, and turn happy patients into 5-star reviews—automatically.',
    type: 'website',
    url: 'https://kyrscaling.com/solutions/veneeros',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VeneerOS - The Veneer Revenue Operating System',
    description: 'Capture every lead, convert more consults, and turn happy patients into 5-star reviews—automatically.',
  },
}

export default function VeneerOSLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

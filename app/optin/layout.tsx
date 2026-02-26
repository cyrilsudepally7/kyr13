import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Free 14-Day AI Receptionist Trial | KYR Scaling',
  description: 'Stop losing $15K-$40K veneer cases to missed calls. Try our AI Receptionist free for 14 days. Books consults 24/7, qualifies leads automatically. Enrollment closes March 10.',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Free 14-Day AI Receptionist Trial for Veneer Clinics',
    description: 'Stop losing high-ticket veneer cases to missed calls. 24/7 AI that books consultations automatically.',
    type: 'website',
    url: 'https://kyrscaling.com/optin',
  },
}

export default function OptInLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <div className="optin-page">{children}</div>
}

import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'PlinthOS - Student Org Website Building | KYR Scaling',
  description: 'Giving away all my knowledge about Student Org Website Building FOR FREE. Built for student organizations at UT Dallas.',
  openGraph: {
    title: 'PlinthOS - Student Org Website Building',
    description: 'Giving away all my knowledge about Student Org Website Building FOR FREE.',
    type: 'website',
    url: 'https://plinthos.kyrscaling.com',
  },
}

export default function PlinthosLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

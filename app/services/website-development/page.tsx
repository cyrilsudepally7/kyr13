'use client'

import { Globe } from 'lucide-react'
import { ServicePageLayout } from '@/components/shared/ServicePageLayout'

const pageData = {
  icon: Globe,
  title: 'Website Development',
  tagline: 'Your 24/7 sales machine',
  description: 'High-converting websites built for speed, SEO, and seamless user experience. Designed to capture leads and drive action.',
  gradient: 'from-purple-500/30 to-transparent',
  features: [
    {
      title: 'Conversion-Optimized Design',
      description: 'Every element strategically placed to guide visitors toward taking action.',
    },
    {
      title: 'Lightning-Fast Performance',
      description: 'Sub-second load times with modern tech stack for the best user experience and SEO.',
    },
    {
      title: 'Mobile-First Approach',
      description: 'Flawless experience on every device, because most traffic is mobile.',
    },
    {
      title: 'SEO Foundation',
      description: 'Built-in technical SEO best practices so you rank from day one.',
    },
    {
      title: 'Analytics Integration',
      description: 'Track every visitor, click, and conversion with proper attribution.',
    },
    {
      title: 'Easy Content Management',
      description: 'Update your own content without touching code using a simple CMS.',
    },
  ],
  outcomes: [
    'Higher conversion rates from day one',
    'Faster page loads = better user experience',
    'Improved search engine rankings',
    'Professional credibility that builds trust',
    'A foundation built for future growth',
  ],
  faqs: [
    {
      question: 'What tech stack do you use?',
      answer: 'We primarily build with Next.js, React, and Tailwind CSS for optimal performance and flexibility. For simpler sites, we also work with Webflow.',
    },
    {
      question: 'How long does a website take to build?',
      answer: 'Most websites launch within 2-4 weeks. Complex sites with custom features may take 4-8 weeks.',
    },
    {
      question: 'Do you handle hosting?',
      answer: 'Yes. We deploy to fast, reliable platforms like Vercel or Netlify with free SSL and global CDN included.',
    },
    {
      question: 'Can I update the website myself?',
      answer: 'Absolutely. We set up a simple CMS or train you on basic updates depending on your needs.',
    },
  ],
}

export default function WebsiteDevelopmentPage() {
  return <ServicePageLayout {...pageData} />
}

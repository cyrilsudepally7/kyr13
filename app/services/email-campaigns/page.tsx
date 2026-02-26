'use client'

import { Mail } from 'lucide-react'
import { ServicePageLayout } from '@/components/shared/ServicePageLayout'

const pageData = {
  icon: Mail,
  title: 'Email Campaigns',
  tagline: 'Nurture leads on autopilot',
  description: 'Automated nurture sequences that turn cold leads into loyal customers with the right message at the right time.',
  gradient: 'from-green-500/30 to-transparent',
  features: [
    {
      title: 'Behavior-Triggered Sequences',
      description: 'Emails that send automatically based on what your leads do (or don\'t do).',
    },
    {
      title: 'Welcome & Onboarding Flows',
      description: 'Make great first impressions with automated welcome sequences.',
    },
    {
      title: 'Re-engagement Campaigns',
      description: 'Win back cold leads with strategically timed follow-ups.',
    },
    {
      title: 'A/B Testing',
      description: 'Continuously optimize subject lines, content, and timing for best results.',
    },
    {
      title: 'Segmentation Setup',
      description: 'Send the right message to the right people with smart list segmentation.',
    },
    {
      title: 'Analytics & Reporting',
      description: 'Track opens, clicks, and conversions with clear attribution to revenue.',
    },
  ],
  outcomes: [
    'Higher email open and click rates',
    'More conversions from existing leads',
    'Consistent nurturing without manual effort',
    'Better customer relationships at scale',
    'Clear ROI tracking on email revenue',
  ],
  faqs: [
    {
      question: 'What email platforms do you work with?',
      answer: 'We work with most major platforms including Klaviyo, Mailchimp, ConvertKit, ActiveCampaign, and HubSpot.',
    },
    {
      question: 'Do you write the email copy?',
      answer: 'Yes. We handle strategy, copywriting, design, and implementation. You just review and approve.',
    },
    {
      question: 'How many emails are in a typical sequence?',
      answer: 'It depends on the goal, but most sequences are 5-10 emails. We design based on your sales cycle.',
    },
    {
      question: 'Can you help with deliverability?',
      answer: 'Absolutely. We set up proper authentication (SPF, DKIM, DMARC) and follow best practices to maximize inbox placement.',
    },
  ],
}

export default function EmailCampaignsPage() {
  return <ServicePageLayout {...pageData} />
}

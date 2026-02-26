'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { contact, siteConfig } from '@/lib/content'
import { PrimaryButton, SecondaryButton } from '@/components/ui/Button'
import { Mail, Instagram, Linkedin, Send, CheckCircle, MapPin } from 'lucide-react'

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [smsConsent, setSmsConsent] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    
    const form = e.currentTarget
    const formData = new FormData(form)
    
    // Add SMS consent to form data
    formData.append('sms_consent', smsConsent ? 'Yes' : 'No')
    formData.append('sms_consent_timestamp', smsConsent ? new Date().toISOString() : 'N/A')
    
    try {
      const response = await fetch('https://formspree.io/f/xeeeaylj', {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      })
      
      if (response.ok) {
        setIsSubmitted(true)
        form.reset()
        setSmsConsent(false)
      }
    } catch (error) {
      console.error('Form submission error:', error)
    }
    
    setIsLoading(false)
  }

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-6">
              {contact.title}
            </h1>
            <p className="text-xl text-white/50 mb-10">
              {contact.subtitle}
            </p>

            {/* Contact Info */}
            <div className="space-y-6 mb-10">
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <Mail className="w-5 h-5 text-white/60" />
                </div>
                <div>
                  <span className="text-sm text-white/40">Email</span>
                  <p className="text-white group-hover:text-white/80 transition-colors">
                    {contact.email}
                  </p>
                </div>
              </a>

              <a
                href="https://maps.google.com/?q=8951+Cypress+Waters+Boulevard+Suite+160+Dallas+TX+75019"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors flex-shrink-0">
                  <MapPin className="w-5 h-5 text-white/60" />
                </div>
                <div>
                  <span className="text-sm text-white/40">Address</span>
                  <p className="text-white group-hover:text-white/80 transition-colors">
                    8951 Cypress Waters Boulevard<br />
                    Suite 160<br />
                    Dallas, TX 75019
                  </p>
                </div>
              </a>
            </div>

            {/* Social Links */}
            <div className="space-y-6">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <Instagram className="w-5 h-5 text-white/60" />
                </div>
                <div>
                  <span className="text-sm text-white/40">Instagram</span>
                  <p className="text-white group-hover:text-white/80 transition-colors">
                    @kyrscaling
                  </p>
                </div>
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <Linkedin className="w-5 h-5 text-white/60" />
                </div>
                <div>
                  <span className="text-sm text-white/40">LinkedIn</span>
                  <p className="text-white group-hover:text-white/80 transition-colors">
                    KYR Scaling
                  </p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="glass-card rounded-2xl p-8">
              {/* Business Name Header */}
              <div className="text-center mb-6 pb-6 border-b border-white/10">
                <h2 className="text-xl font-bold text-white">KYR Scaling LLC</h2>
                <p className="text-sm text-white/50">Contact Form</p>
              </div>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-8 h-8 text-green-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    Message Sent
                  </h3>
                  <p className="text-white/50 mb-6">
                    Thanks for reaching out. We&apos;ll get back to you soon.
                  </p>
                  <SecondaryButton onClick={() => setIsSubmitted(false)}>
                    Send Another Message
                  </SecondaryButton>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-white mb-2">
                      Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full px-4 py-3 rounded-xl"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-white mb-2">
                      Email <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 rounded-xl"
                      placeholder="you@company.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-white mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className="w-full px-4 py-3 rounded-xl"
                      placeholder="(555) 123-4567"
                    />
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-white mb-2">
                      Company / Organization
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      className="w-full px-4 py-3 rounded-xl"
                      placeholder="Your company (optional)"
                    />
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-white mb-2">
                      Service Interested In
                    </label>
                    <select
                      id="service"
                      name="service"
                      className="w-full px-4 py-3 rounded-xl"
                    >
                      <option value="">Select a service (optional)</option>
                      <option value="AI Automations">AI Automations</option>
                      <option value="Website Development">Website Development</option>
                      <option value="Email Campaigns">Email Campaigns</option>
                      <option value="Full AI Growth System">Full AI Growth System</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-white mb-2">
                      Message <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  {/* SMS Consent Section - OPTIONAL */}
                  <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
                    <p className="text-sm font-medium text-white mb-4">SMS Text Message Communications (Optional)</p>
                    
                    {/* Disclosures BEFORE checkbox - clearly visible */}
                    <div className="mb-4 p-3 rounded-lg bg-white/[0.03] border border-white/5 space-y-2 text-sm">
                      <p className="text-white/80">
                        <span className="text-white font-semibold">Message Types:</span> Informational, service, and promotional SMS messages including appointment confirmations, reminders, updates, notifications, and special offers.
                      </p>
                      <p className="text-white/80">
                        <span className="text-white font-semibold">Message Frequency:</span> Message frequency varies.
                      </p>
                      <p className="text-white/80">
                        <span className="text-white font-semibold">Rates:</span> Msg & data rates may apply.
                      </p>
                      <p className="text-white/80">
                        <span className="text-white font-semibold">Opt-Out:</span> Reply STOP to opt out.
                      </p>
                      <p className="text-white/80">
                        <span className="text-white font-semibold">Help:</span> Reply HELP for help.
                      </p>
                    </div>

                    {/* Checkbox */}
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={smsConsent}
                        onChange={(e) => setSmsConsent(e.target.checked)}
                        className="mt-1 w-4 h-4 rounded border-white/20 bg-white/5 text-blue-500 focus:ring-blue-500 focus:ring-offset-0 cursor-pointer"
                      />
                      <span className="text-sm text-white/70">
                        I agree to receive informational, service, and promotional SMS messages from <strong className="text-white">KYR Scaling LLC</strong>. Recurring messages may include updates, notifications, and offers. Message frequency varies. Msg &amp; data rates may apply. Reply STOP to opt out. Reply HELP for help.
                      </span>
                    </label>

                    <p className="text-xs text-white/50 mt-3">
                      View our{' '}
                      <Link href="/privacy-policy" className="text-blue-400 hover:underline">Privacy Policy</Link>
                      {' '}and{' '}
                      <Link href="/terms-of-service" className="text-blue-400 hover:underline">Terms of Service</Link>.
                    </p>
                  </div>

                  <PrimaryButton
                    type="submit"
                    className="w-full justify-center"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="w-4 h-4" />
                        Send Message
                      </span>
                    )}
                  </PrimaryButton>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

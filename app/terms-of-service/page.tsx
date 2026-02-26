'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function TermsOfServicePage() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Terms of Service
          </h1>
          <p className="text-white/50">
            Last updated: February 16, 2026
          </p>
          <p className="text-white/70 mt-4">
            Welcome to <strong className="text-white">KYR Scaling LLC</strong>. These Terms of Service (&quot;Terms&quot;) govern your access to and use of our website, services, and SMS text messaging services. By using our services, you agree to these Terms.
          </p>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="space-y-12"
        >
          {/* SECTION 1: Services Overview */}
          <section id="services" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-white/10">
              Services Overview
            </h2>
            <p className="text-white/70 mb-4">
              KYR Scaling LLC provides AI-powered automation and growth services for businesses, including:
            </p>
            <ul className="list-disc list-inside text-white/60 space-y-2">
              <li>AI receptionist and virtual assistant solutions</li>
              <li>Appointment scheduling and management automation</li>
              <li>Customer communication automation via SMS text messages and email</li>
              <li>Lead qualification and follow-up automation</li>
              <li>Website development and optimization</li>
              <li>Email marketing campaign management</li>
              <li>Business process automation</li>
            </ul>
          </section>

          {/* SECTION 2: SMS Terms - Description of Use Cases */}
          <section id="sms-use-cases" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-white/10">
              SMS Text Messaging Terms
            </h2>
            
            <div className="space-y-6">
              {/* Use Cases */}
              <div className="p-6 rounded-xl bg-blue-500/10 border border-blue-500/20">
                <h3 className="text-lg font-semibold text-white mb-3">Description of SMS Use Cases</h3>
                <p className="text-white/70 mb-3">
                  By opting in to SMS messages from KYR Scaling LLC, you may receive text messages for the following purposes:
                </p>
                <ul className="list-disc list-inside text-white/70 space-y-1">
                  <li><strong className="text-white">Informational Messages:</strong> Important information about your account and services</li>
                  <li><strong className="text-white">Service Messages:</strong> Appointment confirmations, reminders, and service updates</li>
                  <li><strong className="text-white">Promotional Messages:</strong> Special offers, promotions, and marketing communications</li>
                  <li><strong className="text-white">Updates & Notifications:</strong> News, updates, and notifications about our services</li>
                </ul>
              </div>

              {/* Message Frequency */}
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <h3 className="text-lg font-semibold text-white mb-2">Message Frequency Disclosure</h3>
                <p className="text-white/60">
                  <strong className="text-white">Message frequency varies.</strong> Recurring messages may include updates, notifications, and offers. The number of SMS messages you receive depends on your interactions with our services, appointment schedule, and promotional campaigns.
                </p>
              </div>

              {/* Message & Data Rates */}
              <div className="p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
                <h3 className="text-lg font-semibold text-white mb-2">Message and Data Rates Disclosure</h3>
                <p className="text-white/70">
                  <strong className="text-yellow-400">Msg & data rates may apply.</strong> Standard messaging rates from your mobile carrier apply to SMS messages sent and received. Please contact your carrier for details about your messaging plan and any applicable charges.
                </p>
              </div>

              {/* Opt-Out Instructions */}
              <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20">
                <h3 className="text-lg font-semibold text-white mb-2">Opt-Out Instructions</h3>
                <p className="text-white/70 mb-2">
                  You can stop receiving SMS messages from KYR Scaling LLC at any time:
                </p>
                <ul className="list-disc list-inside text-white/70 space-y-1">
                  <li>Reply <strong className="text-green-400">STOP</strong> to opt out and immediately unsubscribe</li>
                  <li>After opting out, you will receive one final confirmation message</li>
                  <li>You will not receive further SMS messages unless you opt in again</li>
                </ul>
              </div>

              {/* Help Instructions */}
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <h3 className="text-lg font-semibold text-white mb-2">Help Instructions</h3>
                <p className="text-white/60">
                  For assistance with SMS messages, reply <strong className="text-white">HELP</strong> to any message or contact our support team.
                </p>
              </div>

              {/* Customer Support Contact */}
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <h3 className="text-lg font-semibold text-white mb-2">Customer Support Contact</h3>
                <p className="text-white/60">
                  For questions about SMS messaging or any of our services, contact us:
                </p>
                <ul className="list-none text-white/60 mt-2 space-y-1">
                  <li><strong className="text-white">Email:</strong> <a href="mailto:support@kyrscaling.com" className="text-blue-400 hover:underline">support@kyrscaling.com</a></li>
                  <li><strong className="text-white">Address:</strong> 8951 Cypress Waters Boulevard, Suite 160, Dallas, TX 75019</li>
                </ul>
              </div>

              {/* Carrier Liability Disclaimer */}
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <h3 className="text-lg font-semibold text-white mb-2">Carrier Liability Disclaimer</h3>
                <p className="text-white/60">
                  <strong className="text-white">Carriers are not liable for delayed or undelivered messages.</strong> Message delivery is subject to effective transmission from your mobile network provider. KYR Scaling LLC and mobile carriers (including AT&T, Verizon, T-Mobile, and others) are not responsible for delayed, undelivered, or misdirected messages due to network issues, device problems, or other factors outside our control.
                </p>
              </div>

              {/* Age Restriction */}
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20">
                <h3 className="text-lg font-semibold text-white mb-2">Age Restriction (18+)</h3>
                <p className="text-white/70">
                  <strong className="text-white">You must be at least 18 years of age to use our SMS services.</strong> By opting in to receive SMS messages from KYR Scaling LLC, you confirm that you are 18 years of age or older. We do not knowingly send SMS messages to individuals under 18.
                </p>
              </div>

              {/* Link to Privacy Policy */}
              <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20">
                <h3 className="text-lg font-semibold text-white mb-2">Privacy Policy</h3>
                <p className="text-white/70">
                  For information about how we collect, use, and protect your personal information including your mobile phone number, please review our{' '}
                  <Link href="/privacy-policy" className="text-purple-400 hover:underline font-medium">
                    Privacy Policy
                  </Link>.
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 3: User Responsibilities */}
          <section id="responsibilities" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-white/10">
              User Responsibilities
            </h2>
            <p className="text-white/70 mb-4">
              By using our services, you agree to:
            </p>
            <ul className="list-disc list-inside text-white/60 space-y-2">
              <li>Provide accurate, current, and complete information</li>
              <li>Maintain the security and confidentiality of your account</li>
              <li>Use our services only for lawful purposes</li>
              <li>Not interfere with or disrupt our services or systems</li>
              <li>Comply with all applicable laws and regulations</li>
              <li>Not use our services to send spam or unsolicited messages</li>
            </ul>
          </section>

          {/* SECTION 4: Intellectual Property */}
          <section id="intellectual-property" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-white/10">
              Intellectual Property
            </h2>
            <p className="text-white/70">
              All content, features, and functionality of our website and services, including text, graphics, logos, icons, images, and software, are the exclusive property of KYR Scaling LLC and are protected by copyright, trademark, and other intellectual property laws. You may not reproduce, distribute, modify, or create derivative works without our prior written consent.
            </p>
          </section>

          {/* SECTION 5: Limitation of Liability */}
          <section id="liability" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-white/10">
              Limitation of Liability
            </h2>
            <div className="p-6 rounded-xl bg-white/[0.02] border border-white/5">
              <p className="text-white/70 mb-4">
                TO THE MAXIMUM EXTENT PERMITTED BY LAW, KYR SCALING LLC SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO:
              </p>
              <ul className="list-disc list-inside text-white/60 space-y-1">
                <li>Loss of profits, revenue, or business opportunities</li>
                <li>Loss of data or information</li>
                <li>Business interruption</li>
                <li>Damages resulting from delayed or undelivered SMS messages</li>
                <li>Personal injury or property damage</li>
              </ul>
              <p className="text-white/70 mt-4">
                IN NO EVENT SHALL OUR TOTAL LIABILITY EXCEED THE AMOUNT PAID BY YOU TO KYR SCALING LLC IN THE TWELVE (12) MONTHS PRECEDING THE CLAIM.
              </p>
            </div>
          </section>

          {/* SECTION 6: Disclaimer of Warranties */}
          <section id="warranties" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-white/10">
              Disclaimer of Warranties
            </h2>
            <p className="text-white/70">
              OUR SERVICES ARE PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. KYR SCALING LLC DOES NOT WARRANT THAT SERVICES WILL BE UNINTERRUPTED, ERROR-FREE, OR SECURE.
            </p>
          </section>

          {/* SECTION 7: Indemnification */}
          <section id="indemnification" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-white/10">
              Indemnification
            </h2>
            <p className="text-white/70">
              You agree to indemnify, defend, and hold harmless KYR Scaling LLC and its officers, directors, employees, and agents from any claims, liabilities, damages, losses, or expenses arising out of your use of our services, your violation of these Terms, or your violation of any third-party rights.
            </p>
          </section>

          {/* SECTION 8: Termination */}
          <section id="termination" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-white/10">
              Termination
            </h2>
            <p className="text-white/70">
              KYR Scaling LLC reserves the right to suspend or terminate your access to our services at any time, with or without cause, and with or without notice. You may terminate your use of our services at any time by discontinuing use and contacting us to close your account.
            </p>
          </section>

          {/* SECTION 9: Governing Law */}
          <section id="governing-law" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-white/10">
              Governing Law
            </h2>
            <p className="text-white/70">
              These Terms shall be governed by and construed in accordance with the laws of the State of Texas, without regard to conflict of law provisions. Any disputes arising under these Terms shall be resolved in the state or federal courts located in Dallas County, Texas.
            </p>
          </section>

          {/* SECTION 10: Modifications */}
          <section id="modifications" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-white/10">
              Modifications to Terms
            </h2>
            <p className="text-white/70">
              KYR Scaling LLC reserves the right to modify these Terms at any time. Changes will be posted on this page with an updated &quot;Last updated&quot; date. Your continued use of our services after modifications constitutes acceptance of the revised Terms. We encourage you to review these Terms periodically.
            </p>
          </section>

          {/* SECTION 11: Severability */}
          <section id="severability" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-white/10">
              Severability
            </h2>
            <p className="text-white/70">
              If any provision of these Terms is found to be unenforceable or invalid, that provision shall be limited or eliminated to the minimum extent necessary, and the remaining provisions shall remain in full force and effect.
            </p>
          </section>

          {/* SECTION 12: Contact */}
          <section id="contact" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-white/10">
              Contact Information
            </h2>
            <p className="text-white/70 mb-4">
              If you have questions about these Terms of Service, please contact us:
            </p>
            <div className="p-6 rounded-xl bg-white/[0.02] border border-white/5">
              <p className="text-white font-semibold text-lg mb-3">KYR Scaling LLC</p>
              <div className="text-white/60 space-y-1">
                <p>8951 Cypress Waters Boulevard, Suite 160</p>
                <p>Dallas, TX 75019</p>
                <p className="mt-3">
                  <strong className="text-white">Email:</strong>{' '}
                  <a href="mailto:support@kyrscaling.com" className="text-blue-400 hover:underline">support@kyrscaling.com</a>
                </p>
                <p>
                  <strong className="text-white">Website:</strong>{' '}
                  <a href="https://kyrscaling.com" className="text-blue-400 hover:underline">kyrscaling.com</a>
                </p>
              </div>
            </div>
          </section>

          {/* Back Link */}
          <div className="pt-8 border-t border-white/10">
            <Link href="/" className="text-blue-400 hover:underline">
              ← Back to Home
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

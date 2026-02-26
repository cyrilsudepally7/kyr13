'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function PrivacyPolicyPage() {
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
            Privacy Policy
          </h1>
          <p className="text-white/50">
            Last updated: February 16, 2026
          </p>
          <p className="text-white/70 mt-4">
            <strong className="text-white">KYR Scaling LLC</strong> (&quot;Company,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information.
          </p>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="space-y-12"
        >
          {/* SECTION 1: What Information is Collected */}
          <section id="information-collected" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-white/10">
              What Information We Collect
            </h2>
            <p className="text-white/70 mb-4">
              KYR Scaling LLC collects the following types of personal information:
            </p>
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <h3 className="text-lg font-semibold text-white mb-2">Personal Information You Provide</h3>
                <ul className="list-disc list-inside text-white/60 space-y-1">
                  <li>Full name</li>
                  <li>Email address</li>
                  <li>Phone number (including mobile phone number for SMS)</li>
                  <li>Business name and company information</li>
                  <li>Mailing address</li>
                  <li>Any other information you voluntarily submit through our forms</li>
                </ul>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <h3 className="text-lg font-semibold text-white mb-2">Automatically Collected Information</h3>
                <ul className="list-disc list-inside text-white/60 space-y-1">
                  <li>IP address and device identifiers</li>
                  <li>Browser type and version</li>
                  <li>Operating system</li>
                  <li>Pages visited and time spent on pages</li>
                  <li>Referring website addresses</li>
                  <li>Click patterns and navigation data</li>
                </ul>
              </div>
            </div>
          </section>

          {/* SECTION 2: How User Data is Used */}
          <section id="how-data-used" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-white/10">
              How We Use Your Information
            </h2>
            <p className="text-white/70 mb-4">
              KYR Scaling LLC uses the information we collect for the following purposes:
            </p>
            <ul className="list-disc list-inside text-white/60 space-y-2">
              <li>To provide, operate, and maintain our AI automation services</li>
              <li>To communicate with you regarding appointments, service updates, and requested information via email, phone, or SMS text messages</li>
              <li>To respond to your inquiries and provide customer support</li>
              <li>To send appointment reminders and service notifications</li>
              <li>To process transactions and send related information</li>
              <li>To improve our website, services, and user experience</li>
              <li>To send administrative information, updates to our terms and policies</li>
              <li>To comply with legal obligations and enforce our terms</li>
              <li>To protect against fraudulent, unauthorized, or illegal activity</li>
            </ul>
          </section>

          {/* SECTION 3: SMS Opt-In Details */}
          <section id="sms-opt-in" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-white/10">
              SMS Opt-In and Text Messaging Terms
            </h2>
            <div className="p-6 rounded-xl bg-blue-500/10 border border-blue-500/20 mb-6">
              <p className="text-white leading-relaxed">
                By providing your mobile phone number and checking the SMS consent box on our contact form, you expressly consent to receive SMS text messages from <strong>KYR Scaling LLC</strong>. Message types include:
              </p>
              <ul className="list-disc list-inside text-white/80 mt-3 space-y-1">
                <li>Informational messages</li>
                <li>Service messages</li>
                <li>Promotional SMS messages</li>
                <li>Appointment confirmations and reminders</li>
                <li>Updates, notifications, and special offers</li>
              </ul>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <h3 className="text-lg font-semibold text-white mb-2">Message Frequency</h3>
                <p className="text-white/60">
                  Message frequency varies based on your interactions with our services, appointment schedule, and promotional campaigns. Recurring messages may include updates, notifications, and offers.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <h3 className="text-lg font-semibold text-white mb-2">Message and Data Rates</h3>
                <p className="text-white/60">
                  <strong className="text-white">Msg & data rates may apply.</strong> Please consult your mobile carrier&apos;s pricing plan for details on charges for SMS messages.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20">
                <h3 className="text-lg font-semibold text-white mb-2">How to Opt-Out of SMS</h3>
                <p className="text-white/70">
                  You can opt out of receiving SMS messages at any time by replying <strong className="text-green-400">STOP</strong> to any message you receive from us. After opting out, you will receive a single confirmation message and will no longer receive SMS communications unless you opt in again.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <h3 className="text-lg font-semibold text-white mb-2">How to Get Help</h3>
                <p className="text-white/60">
                  Reply <strong className="text-white">HELP</strong> to any SMS message for assistance, or contact us at <a href="mailto:support@kyrscaling.com" className="text-blue-400 hover:underline">support@kyrscaling.com</a>.
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 4: Mobile Info Sharing Statement */}
          <section id="mobile-sharing" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-white/10">
              Mobile Information Sharing Statement
            </h2>
            <div className="p-6 rounded-xl bg-green-500/10 border border-green-500/20">
              <p className="text-white leading-relaxed font-medium text-lg">
                KYR Scaling LLC does not sell, rent, lease, or share your mobile phone number or SMS consent data with any third parties for marketing or promotional purposes.
              </p>
            </div>
            <p className="text-white/70 mt-4">
              Your mobile phone number and SMS consent information may only be shared with:
            </p>
            <ul className="list-disc list-inside text-white/60 mt-2 space-y-1">
              <li>SMS gateway service providers who help us deliver text messages (under strict confidentiality agreements)</li>
              <li>As required by law, such as in response to a subpoena or court order</li>
            </ul>
          </section>

          {/* SECTION 5: Cookie & Tracking Practices */}
          <section id="cookies" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-white/10">
              Cookie and Tracking Practices
            </h2>
            <p className="text-white/70 mb-4">
              KYR Scaling LLC uses cookies and similar tracking technologies on our website to:
            </p>
            <ul className="list-disc list-inside text-white/60 space-y-2 mb-4">
              <li>Remember your preferences and settings</li>
              <li>Understand how you interact with our website</li>
              <li>Analyze website traffic and usage patterns</li>
              <li>Improve our website functionality and user experience</li>
              <li>Deliver relevant content and measure effectiveness</li>
            </ul>
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
              <h3 className="text-lg font-semibold text-white mb-2">Types of Cookies We Use</h3>
              <ul className="list-disc list-inside text-white/60 space-y-1">
                <li><strong className="text-white">Essential Cookies:</strong> Required for basic website functionality</li>
                <li><strong className="text-white">Analytics Cookies:</strong> Help us understand how visitors use our site (Google Analytics)</li>
                <li><strong className="text-white">Preference Cookies:</strong> Remember your settings and preferences</li>
              </ul>
            </div>
            <p className="text-white/70 mt-4">
              You can control cookies through your browser settings. Disabling cookies may limit certain features of our website.
            </p>
          </section>

          {/* SECTION 6: Data Security and Handling */}
          <section id="data-security" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-white/10">
              Data Security and Handling
            </h2>
            <p className="text-white/70 mb-4">
              KYR Scaling LLC implements reasonable administrative, technical, and physical security measures to protect your personal information:
            </p>
            <ul className="list-disc list-inside text-white/60 space-y-2">
              <li>SSL/TLS encryption for data transmitted to and from our website</li>
              <li>Secure storage systems with access controls and authentication</li>
              <li>Regular security assessments and vulnerability testing</li>
              <li>Employee training on data protection and privacy practices</li>
              <li>Limited access to personal information on a need-to-know basis</li>
              <li>Data backup and recovery procedures</li>
            </ul>
            <p className="text-white/70 mt-4">
              While we strive to protect your personal information, no method of transmission over the Internet or electronic storage is 100% secure. We cannot guarantee absolute security but are committed to maintaining appropriate safeguards.
            </p>
          </section>

          {/* SECTION 7: User Rights */}
          <section id="user-rights" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-white/10">
              Your Rights Regarding Your Information
            </h2>
            <p className="text-white/70 mb-4">
              Depending on your location, you may have the following rights regarding your personal information:
            </p>
            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <h3 className="font-semibold text-white">Right to Access</h3>
                <p className="text-white/60 text-sm">You may request a copy of the personal information we hold about you.</p>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <h3 className="font-semibold text-white">Right to Correction</h3>
                <p className="text-white/60 text-sm">You may request that we correct any inaccurate or incomplete personal information.</p>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <h3 className="font-semibold text-white">Right to Deletion</h3>
                <p className="text-white/60 text-sm">You may request that we delete your personal information, subject to certain legal exceptions.</p>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <h3 className="font-semibold text-white">Right to Opt-Out</h3>
                <p className="text-white/60 text-sm">You may opt out of receiving marketing communications or SMS messages at any time.</p>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <h3 className="font-semibold text-white">Right to Data Portability</h3>
                <p className="text-white/60 text-sm">You may request a copy of your data in a portable, machine-readable format.</p>
              </div>
            </div>
            <p className="text-white/70 mt-4">
              To exercise any of these rights, please contact us at <a href="mailto:support@kyrscaling.com" className="text-blue-400 hover:underline">support@kyrscaling.com</a>.
            </p>
          </section>

          {/* SECTION 8: Third-Party Links */}
          <section id="third-party" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-white/10">
              Third-Party Links
            </h2>
            <p className="text-white/70">
              Our website may contain links to third-party websites or services. KYR Scaling LLC is not responsible for the privacy practices or content of these third-party sites. We encourage you to review the privacy policies of any third-party sites you visit.
            </p>
          </section>

          {/* SECTION 9: Children's Privacy */}
          <section id="children" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-white/10">
              Children&apos;s Privacy
            </h2>
            <p className="text-white/70">
              Our services are intended for users who are at least 18 years of age. KYR Scaling LLC does not knowingly collect personal information from children under 18. If you believe we have collected information from a child under 18, please contact us immediately at <a href="mailto:support@kyrscaling.com" className="text-blue-400 hover:underline">support@kyrscaling.com</a> so we can delete such information.
            </p>
          </section>

          {/* SECTION 10: Changes */}
          <section id="changes" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-white/10">
              Changes to This Privacy Policy
            </h2>
            <p className="text-white/70">
              KYR Scaling LLC may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated &quot;Last updated&quot; date. Your continued use of our services after any modifications constitutes your acceptance of the updated Privacy Policy. We encourage you to review this policy periodically.
            </p>
          </section>

          {/* SECTION 11: Contact */}
          <section id="contact" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-white/10">
              Contact Information
            </h2>
            <p className="text-white/70 mb-4">
              If you have questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:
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

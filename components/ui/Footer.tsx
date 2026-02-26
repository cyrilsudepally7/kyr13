'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, Instagram, Linkedin } from 'lucide-react'

const footerLinks = {
  services: [
    { name: 'AI Automations', href: '/services/ai-automations' },
    { name: 'Website Development', href: '/services/website-development' },
    { name: 'Email Campaigns', href: '/services/email-campaigns' },
  ],
  company: [
    { name: 'About', href: '/about' },
    { name: 'Work', href: '/work' },
    { name: 'Contact', href: '/contact' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '/privacy-policy' },
    { name: 'Terms of Service', href: '/terms-of-service' },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Image
                src="/logo.png"
                alt="KYR"
                width={32}
                height={32}
                className="w-8 h-8"
              />
              <span className="font-bold text-white">KYR Scaling LLC</span>
            </Link>
            <p className="text-white/40 text-sm max-w-xs mb-6">
              Building AI-powered growth systems that automate, convert, and scale your business.
            </p>
            <div className="text-sm text-white/40 mb-4">
              <p>8951 Cypress Waters Boulevard</p>
              <p>Suite 160</p>
              <p>Dallas, TX 75019</p>
            </div>
            <a
              href="mailto:contact@kyrscaling.com"
              className="text-sm text-white/60 hover:text-white transition-colors block mb-4"
            >
              contact@kyrscaling.com
            </a>
            {/* Social Links */}
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/kyrscaling/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4 text-white/60" />
              </a>
              <a
                href="https://www.linkedin.com/company/kyrscaling/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4 text-white/60" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/40 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/40 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/40 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6">
            <p className="text-sm text-white/30">
              © {new Date().getFullYear()} KYR Scaling LLC. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <Link
                href="/privacy-policy"
                className="text-xs text-white/30 hover:text-white/60 transition-colors"
              >
                Privacy Policy
              </Link>
              <span className="text-white/20">|</span>
              <Link
                href="/terms-of-service"
                className="text-xs text-white/30 hover:text-white/60 transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
          <Link
            href="/optin"
            className="group inline-flex items-center gap-1 text-sm text-white/40 hover:text-white transition-colors"
          >
            See If You Qualify
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </footer>
  )
}

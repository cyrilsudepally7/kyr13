'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function WorkPage() {
  return (
    <div className="pt-24 min-h-[80vh] flex items-center justify-center">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm text-white/40 uppercase tracking-widest mb-4 block"
          >
            Our Work
          </motion.span>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Portfolio coming soon
          </h1>

          <p className="text-xl text-white/50 mb-10">
            We&apos;re putting together case studies of our best work. In the meantime, let&apos;s talk about what we can build for you.
          </p>

          <Link
            href="/optin"
            className="group inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-medium rounded-full hover:bg-white/90 transition-all duration-300"
          >
            See If You Qualify
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </div>
  )
}

'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Sparkles, Zap } from 'lucide-react'

const solutions = [
  {
    name: 'VeneerOS',
    description: 'The Veneer Revenue Operating System',
    tagline: 'Capture every lead, convert more consults, and turn happy patients into 5-star reviews—automatically.',
    href: '/solutions/veneeros',
    icon: Zap,
    color: 'purple',
    featured: true,
  },
  {
    name: 'PlinthOS',
    description: 'AI Platform for Student Organizations',
    tagline: 'Giving away all my knowledge about Student Org Website Building FOR FREE.',
    href: '/solutions/plinthos',
    icon: Sparkles,
    color: 'blue',
    featured: false,
  },
]

export default function SolutionsPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] mb-8">
            <Sparkles className="w-4 h-4 text-white/60" />
            <span className="text-sm text-white/60">Industry-Specific Solutions</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Solutions
          </h1>

          <p className="text-xl text-white/50 max-w-2xl mx-auto">
            Purpose-built automation systems for high-value industries. Each solution is designed to solve specific revenue challenges.
          </p>
        </motion.div>

        {/* Solutions Grid */}
        <div className="space-y-6">
          {solutions.map((solution, index) => (
            <motion.div
              key={solution.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <Link
                href={solution.href}
                className={`block p-8 rounded-2xl bg-gradient-to-br from-${solution.color}-500/10 to-transparent border border-${solution.color}-500/20 hover:border-${solution.color}-500/40 transition-all duration-300 group`}
              >
                <div className="flex flex-col md:flex-row md:items-center gap-6">
                  <div className={`w-16 h-16 rounded-2xl bg-${solution.color}-500/20 flex items-center justify-center flex-shrink-0`}>
                    <solution.icon className={`w-8 h-8 text-${solution.color}-400`} />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="text-2xl font-bold text-white">{solution.name}</h2>
                      {solution.featured && (
                        <span className="px-2 py-1 text-xs font-medium bg-purple-500/20 text-purple-300 rounded-full">
                          Featured
                        </span>
                      )}
                    </div>
                    <p className={`text-${solution.color}-300 font-medium mb-2`}>{solution.description}</p>
                    <p className="text-white/50">{solution.tagline}</p>
                  </div>

                  <ArrowRight className="w-6 h-6 text-white/30 group-hover:text-white/60 group-hover:translate-x-2 transition-all" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Coming Soon */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-12 p-6 rounded-xl border border-dashed border-white/10 text-center"
        >
          <p className="text-white/40">
            More industry solutions coming soon. <Link href="/contact" className="text-white/60 hover:text-white underline">Contact us</Link> to discuss your specific needs.
          </p>
        </motion.div>
      </div>
    </div>
  )
}

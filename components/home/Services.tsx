'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'
import { Sparkles, Globe, Mail, ArrowRight, Zap, Clock, TrendingUp } from 'lucide-react'

const services = [
  {
    icon: Sparkles,
    title: 'AI Automations',
    description: 'Intelligent workflows that handle repetitive tasks, qualify leads, and keep your pipeline moving.',
    outcomes: [
      'Automated lead qualification',
      'Smart follow-up sequences',
      '24/7 response systems',
    ],
    href: '/services/ai-automations',
    gradient: 'from-blue-500/20 via-blue-500/5 to-transparent',
  },
  {
    icon: Globe,
    title: 'Website Development',
    description: 'High-converting sites built for speed, SEO, and seamless user experience.',
    outcomes: [
      'Conversion-optimized design',
      'Lightning-fast performance',
      'Built-in analytics',
    ],
    href: '/services/website-development',
    gradient: 'from-purple-500/20 via-purple-500/5 to-transparent',
  },
  {
    icon: Mail,
    title: 'Email Campaigns',
    description: 'Automated nurture sequences that turn cold leads into loyal customers.',
    outcomes: [
      'Behavior-triggered emails',
      'A/B tested messaging',
      'Revenue attribution',
    ],
    href: '/services/email-campaigns',
    gradient: 'from-green-500/20 via-green-500/5 to-transparent',
  },
]

export function Services() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])

  return (
    <section id="services" ref={containerRef} className="py-32 relative overflow-hidden">
      {/* Background accent */}
      <motion.div
        style={{ y }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-white/[0.03] to-transparent pointer-events-none"
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-sm text-white/40 uppercase tracking-widest mb-4 block">What We Do</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Three pillars of
            <span className="text-gradient"> AI Growth</span>
          </h2>
          <p className="text-xl text-white/50 max-w-2xl mx-auto">
            Each service is built to integrate seamlessly, creating a unified growth engine for your business.
          </p>
        </motion.div>

        {/* Services - flowing layout */}
        <div className="space-y-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
            >
              <Link href={service.href} className="group block">
                <div className={`relative rounded-3xl p-8 md:p-12 bg-gradient-to-br ${service.gradient} border border-white/5 hover:border-white/10 transition-all duration-500 overflow-hidden`}>
                  {/* Hover glow effect */}
                  <div className="absolute inset-0 bg-gradient-radial from-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-8">
                    {/* Icon */}
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0"
                    >
                      <service.icon className="w-8 h-8 text-white/70" />
                    </motion.div>

                    {/* Content */}
                    <div className="flex-1">
                      <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 group-hover:text-gradient transition-all duration-300">
                        {service.title}
                      </h3>
                      <p className="text-white/50 text-lg mb-4 max-w-xl">
                        {service.description}
                      </p>
                      <div className="flex flex-wrap gap-3">
                        {service.outcomes.map((outcome) => (
                          <span
                            key={outcome}
                            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 text-sm text-white/60"
                          >
                            <Zap className="w-3 h-3" />
                            {outcome}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Arrow */}
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-all duration-300">
                        <ArrowRight className="w-5 h-5 text-white/50 group-hover:text-black transition-colors" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

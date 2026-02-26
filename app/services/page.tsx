'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Sparkles, Globe, Mail, ArrowRight } from 'lucide-react'

const services = [
  {
    icon: Sparkles,
    title: 'AI Automations',
    description: 'Intelligent workflows that handle repetitive tasks, qualify leads, and keep your pipeline moving 24/7.',
    href: '/services/ai-automations',
    gradient: 'from-blue-500/20 to-transparent',
  },
  {
    icon: Globe,
    title: 'Website Development',
    description: 'High-converting sites built for speed, SEO, and seamless user experience.',
    href: '/services/website-development',
    gradient: 'from-purple-500/20 to-transparent',
  },
  {
    icon: Mail,
    title: 'Email Campaigns',
    description: 'Automated nurture sequences that turn cold leads into loyal customers.',
    href: '/services/email-campaigns',
    gradient: 'from-green-500/20 to-transparent',
  },
]

export default function ServicesPage() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-white/[0.05] to-transparent blur-[100px]" />
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm text-white/40 uppercase tracking-widest mb-4 block"
          >
            Our Services
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            Three pillars of <span className="text-gradient">AI Growth</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-xl text-white/50 max-w-2xl mx-auto"
          >
            Each service is designed to integrate seamlessly, creating a unified growth engine for your business.
          </motion.p>
        </div>
      </section>

      {/* Services list */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <div className="space-y-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <Link href={service.href} className="group block">
                  <div className={`relative rounded-2xl p-8 bg-gradient-to-br ${service.gradient} border border-white/5 hover:border-white/15 transition-all duration-500`}>
                    <div className="flex flex-col md:flex-row md:items-center gap-6">
                      <div className="w-16 h-16 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-white/10 transition-colors">
                        <service.icon className="w-8 h-8 text-white/70" />
                      </div>
                      <div className="flex-1">
                        <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-gradient transition-all">
                          {service.title}
                        </h2>
                        <p className="text-white/50">{service.description}</p>
                      </div>
                      <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-all duration-300">
                        <ArrowRight className="w-5 h-5 text-white/50 group-hover:text-black transition-colors" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              Not sure where to start?
            </h2>
            <p className="text-white/50 mb-8">
              Book a call and we&apos;ll help you identify the highest-impact starting point for your business.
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
      </section>
    </div>
  )
}

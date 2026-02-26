'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Search, Wrench, Rocket, LineChart, ArrowRight, Check } from 'lucide-react'

const steps = [
  {
    icon: Search,
    number: '01',
    title: 'Discover',
    duration: 'Week 1',
    description: 'We dig into your business, goals, and current gaps to map out exactly what AI Growth looks like for you.',
    details: [
      'Deep-dive call to understand your business model',
      'Audit of current systems and workflows',
      'Identify automation opportunities',
      'Define success metrics and KPIs',
      'Create custom roadmap and timeline',
    ],
  },
  {
    icon: Wrench,
    number: '02',
    title: 'Build',
    duration: 'Weeks 2-3',
    description: 'Our team constructs your website, automation workflows, and email systems in parallel for fast delivery.',
    details: [
      'Design and develop your website',
      'Build automation workflows',
      'Create email sequences and templates',
      'Integrate all systems together',
      'Internal testing and QA',
    ],
  },
  {
    icon: Rocket,
    number: '03',
    title: 'Launch',
    duration: 'Week 4',
    description: 'Everything goes live together. Your integrated growth system starts working from day one.',
    details: [
      'Final review and approval',
      'Deploy all systems to production',
      'Team training and documentation',
      'Go-live support and monitoring',
      'Celebrate your new growth engine 🎉',
    ],
  },
  {
    icon: LineChart,
    number: '04',
    title: 'Optimize',
    duration: 'Ongoing',
    description: 'We monitor performance, test variations, and continuously improve your system based on real data.',
    details: [
      'Weekly performance reviews',
      'A/B testing and optimization',
      'Conversion rate improvements',
      'New automation opportunities',
      'Quarterly strategy sessions',
    ],
  },
]

export default function ProcessPage() {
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
            Our Process
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            From zero to <span className="text-gradient">AI Growth</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-xl text-white/50 max-w-2xl mx-auto"
          >
            A proven process that gets you from idea to automated growth in weeks, not months.
          </motion.p>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-5xl mx-auto px-6">
          <div className="space-y-16">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                <div className="grid md:grid-cols-[200px_1fr] gap-8">
                  {/* Left - Number & Icon */}
                  <div className="flex md:flex-col items-center md:items-start gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                      <step.icon className="w-8 h-8 text-white/60" />
                    </div>
                    <div>
                      <span className="text-sm text-white/40 font-mono">Step {step.number}</span>
                      <p className="text-sm text-white/30">{step.duration}</p>
                    </div>
                  </div>

                  {/* Right - Content */}
                  <div className="rounded-2xl p-8 bg-white/[0.02] border border-white/5">
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                      {step.title}
                    </h3>
                    <p className="text-white/50 text-lg mb-6">
                      {step.description}
                    </p>
                    <div className="space-y-3">
                      {step.details.map((detail) => (
                        <div key={detail} className="flex items-start gap-3">
                          <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check className="w-3 h-3 text-green-400" />
                          </div>
                          <span className="text-white/60">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Connecting line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute left-[32px] top-[80px] bottom-[-64px] w-px bg-gradient-to-b from-white/10 to-transparent" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Summary */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Typical Timeline
            </h2>
            <p className="text-white/50">
              Most projects launch within 3-4 weeks. Here&apos;s what to expect.
            </p>
          </motion.div>

          <div className="grid grid-cols-4 gap-4">
            {['Week 1', 'Week 2', 'Week 3', 'Week 4'].map((week, index) => (
              <motion.div
                key={week}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="text-center p-4 rounded-xl bg-white/[0.02] border border-white/5"
              >
                <p className="text-sm text-white/40 mb-1">{week}</p>
                <p className="text-white font-medium">
                  {index === 0 && 'Discover'}
                  {index === 1 && 'Build'}
                  {index === 2 && 'Build'}
                  {index === 3 && 'Launch'}
                </p>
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
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to start?
            </h2>
            <p className="text-white/50 mb-8">
              Book a discovery call and let&apos;s map out your AI Growth system.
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

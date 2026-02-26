'use client'

import { motion } from 'framer-motion'
import { Search, Wrench, Rocket, LineChart } from 'lucide-react'

const steps = [
  {
    icon: Search,
    number: '01',
    title: 'Discover',
    description: 'We dig into your business, goals, and current gaps to map out exactly what AI Growth looks like for you.',
  },
  {
    icon: Wrench,
    number: '02',
    title: 'Build',
    description: 'Our team constructs your website, automation workflows, and email systems in parallel for fast delivery.',
  },
  {
    icon: Rocket,
    number: '03',
    title: 'Launch',
    description: 'Everything goes live together. Your integrated growth system starts working from day one.',
  },
  {
    icon: LineChart,
    number: '04',
    title: 'Optimize',
    description: 'We monitor performance, test variations, and continuously improve your system based on real data.',
  },
]

export function Process() {
  return (
    <section id="process" className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gradient-radial from-purple-500/[0.05] to-transparent blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-gradient-radial from-blue-500/[0.05] to-transparent blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-sm text-white/40 uppercase tracking-widest mb-4 block">Our Process</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            From zero to <span className="text-gradient">AI Growth</span>
          </h2>
          <p className="text-xl text-white/50 max-w-2xl mx-auto">
            A proven process that gets you from idea to automated growth in weeks, not months.
          </p>
        </motion.div>

        {/* Process steps - horizontal flowing */}
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute top-16 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent hidden lg:block" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative group"
              >
                {/* Step number badge */}
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 relative z-10 group-hover:bg-white/10 transition-colors duration-300"
                >
                  <span className="text-lg font-bold text-white/60 group-hover:text-white transition-colors">{step.number}</span>
                </motion.div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-gradient transition-all duration-300">
                  {step.title}
                </h3>
                <p className="text-white/50 leading-relaxed">
                  {step.description}
                </p>

                {/* Icon accent */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 0.1 }}
                  viewport={{ once: true }}
                  className="absolute -right-4 -bottom-4 pointer-events-none"
                >
                  <step.icon className="w-32 h-32 text-white" />
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

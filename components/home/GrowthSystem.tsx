'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Globe, Mail, Sparkles, ArrowDown, Zap } from 'lucide-react'

const steps = [
  {
    icon: Globe,
    phase: 'Capture',
    title: 'Website',
    description: 'Your site attracts and captures qualified leads with compelling copy and smart forms.',
    color: 'purple',
  },
  {
    icon: Mail,
    phase: 'Convert',
    title: 'Email',
    description: 'Automated sequences nurture leads with the right message at the right time.',
    color: 'green',
  },
  {
    icon: Sparkles,
    phase: 'Scale',
    title: 'Automations',
    description: 'AI handles the repetitive work so your team can focus on what matters.',
    color: 'blue',
  },
]

export function GrowthSystem() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  })

  const lineHeight = useTransform(scrollYProgress, [0.2, 0.8], ['0%', '100%'])

  return (
    <section ref={containerRef} className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] bg-gradient-radial from-white/[0.02] to-transparent" />
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-24"
        >
          <span className="text-sm text-white/40 uppercase tracking-widest mb-4 block">The System</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            How <span className="text-gradient">AI Growth</span> works
          </h2>
          <p className="text-xl text-white/50 max-w-2xl mx-auto">
            Three integrated systems working in harmony to capture, convert, and scale your business.
          </p>
        </motion.div>

        {/* System flow */}
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2 hidden md:block">
            <motion.div 
              className="w-full bg-gradient-to-b from-purple-500 via-green-500 to-blue-500"
              style={{ height: lineHeight }}
            />
          </div>

          {/* Steps */}
          <div className="space-y-16 md:space-y-24">
            {steps.map((step, index) => (
              <motion.div
                key={step.phase}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.7, delay: index * 0.2 }}
                className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8 md:gap-16`}
              >
                {/* Content side */}
                <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                  <motion.span
                    initial={{ opacity: 0, x: index % 2 === 0 ? 20 : -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-sm text-white/40 uppercase tracking-widest mb-2 block"
                  >
                    Step {index + 1}: {step.phase}
                  </motion.span>
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    {step.title}
                  </h3>
                  <p className="text-lg text-white/50 max-w-md">
                    {step.description}
                  </p>
                </div>

                {/* Center icon */}
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="relative z-10"
                >
                  <div className={`w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-gradient-to-br 
                    ${step.color === 'purple' ? 'from-purple-500/30 to-purple-500/5' : ''}
                    ${step.color === 'green' ? 'from-green-500/30 to-green-500/5' : ''}
                    ${step.color === 'blue' ? 'from-blue-500/30 to-blue-500/5' : ''}
                    border border-white/10 flex items-center justify-center backdrop-blur-sm`}
                  >
                    <step.icon className="w-10 h-10 md:w-12 md:h-12 text-white/80" />
                  </div>
                  
                  {/* Pulse ring */}
                  <motion.div
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className={`absolute inset-0 rounded-2xl border
                      ${step.color === 'purple' ? 'border-purple-500/30' : ''}
                      ${step.color === 'green' ? 'border-green-500/30' : ''}
                      ${step.color === 'blue' ? 'border-blue-500/30' : ''}
                    `}
                  />
                </motion.div>

                {/* Empty space for alignment */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>

          {/* Result indicator */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-24 text-center"
          >
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 border border-white/10">
              <Zap className="w-5 h-5 text-yellow-500" />
              <span className="text-white/70 font-medium">Result: Automated growth that compounds</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

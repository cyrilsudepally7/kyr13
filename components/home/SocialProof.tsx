'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const clients = [
  { name: 'AMA', logo: '/clients/ama.png' },
  { name: 'UNICEF UTD', logo: '/clients/unicef.png' },
  { name: 'FLA', logo: '/clients/fla.png' },
  { name: 'EnVision', logo: '/clients/envision.png' },
  { name: 'SSB', logo: '/clients/ssb.png' },
  { name: 'EBD', logo: '/clients/ebd.png' },
  { name: 'UTD FinTech', logo: '/clients/fintech.png' },
]

export function SocialProof() {
  return (
    <section className="py-24 bg-black border-y border-white/5 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 mb-14">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center text-base md:text-lg text-white/40 uppercase tracking-widest"
        >
          Trusted by teams building modern growth systems
        </motion.p>
      </div>
      
      {/* Marquee wrapper */}
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-black to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-black to-transparent z-10" />
        
        {/* Marquee track */}
        <div className="marquee-container">
          <div className="marquee-track">
            {/* First set */}
            {clients.map((client, i) => (
              <div key={`a-${i}`} className="marquee-item">
                <Image
                  src={client.logo}
                  alt={client.name}
                  width={100}
                  height={60}
                  className="h-14 md:h-16 w-auto object-contain"
                />
              </div>
            ))}
            {/* Duplicate for seamless loop */}
            {clients.map((client, i) => (
              <div key={`b-${i}`} className="marquee-item">
                <Image
                  src={client.logo}
                  alt={client.name}
                  width={100}
                  height={60}
                  className="h-14 md:h-16 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

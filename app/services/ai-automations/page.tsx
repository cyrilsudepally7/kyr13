'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import Link from 'next/link'
import { 
  Sparkles, 
  ArrowRight, 
  Calendar, 
  Star,
  Check,
  ChevronDown,
  Zap,
  TrendingUp,
  Clock,
  MessageSquare,
  Bot,
  Send,
  UserCheck,
  BadgeCheck,
  DollarSign,
  Phone,
  Mail,
  ThumbsUp,
  Shield
} from 'lucide-react'

// Animated counter component
function AnimatedNumber({ value, suffix = '', prefix = '' }: { value: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView) {
      const duration = 2000
      const steps = 60
      const increment = value / steps
      let current = 0
      const timer = setInterval(() => {
        current += increment
        if (current >= value) {
          setCount(value)
          clearInterval(timer)
        } else {
          setCount(Math.floor(current))
        }
      }, duration / steps)
      return () => clearInterval(timer)
    }
  }, [isInView, value])

  return (
    <span ref={ref}>
      {prefix}{count}{suffix}
    </span>
  )
}

const faqs = [
  {
    question: 'What patient management systems do you integrate with?',
    answer: 'We integrate with most major dental PMS systems including Dentrix, Eaglesoft, Open Dental, Curve Dental, and others. If it has an API, we can connect it.',
  },
  {
    question: 'How long does it take to set up?',
    answer: 'Most dental automation systems are live within 2-3 weeks. Complex integrations with multiple locations may take 4-6 weeks.',
  },
  {
    question: 'Will this replace my front desk staff?',
    answer: 'No. This system doesn\'t replace staff—it multiplies their impact. Your team can focus on high-value patient interactions while automation handles the repetitive tasks.',
  },
  {
    question: 'What if a patient has a negative experience?',
    answer: 'The system intelligently routes negative feedback to your team for personal intervention before it becomes a public review. This protects your reputation while giving you a chance to make things right.',
  },
]

export default function AIAutomationsPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[800px] bg-gradient-radial from-blue-500/10 via-purple-500/5 to-transparent blur-[120px]" />
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute top-20 right-20 w-64 h-64 bg-blue-500/20 rounded-full blur-[100px]"
          />
          <motion.div
            animate={{ 
              scale: [1.2, 1, 1.2],
              opacity: [0.2, 0.4, 0.2]
            }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute bottom-20 left-20 w-96 h-96 bg-yellow-500/10 rounded-full blur-[100px]"
          />
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-blue-500/10 border border-blue-500/20 mb-8"
          >
            <Sparkles className="w-10 h-10 text-blue-400" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            AI Automations
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-xl text-white/50 max-w-2xl mx-auto mb-10"
          >
            Turn every website visitor into a qualified lead. Turn every happy patient into a 5-star review. Automatically.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4"
          >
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

      {/* Impact Stats Banner */}
      <section className="py-16 border-y border-white/5 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-yellow-500/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: 73, suffix: '%', label: 'Faster Lead Response' },
              { value: 10, suffix: '+', label: 'Hours Saved Weekly' },
              { value: 4.9, suffix: '★', label: 'Average Rating Boost' },
              { value: 3, suffix: 'x', label: 'More Google Reviews' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                  <AnimatedNumber value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-white/40 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section Title */}
      <section className="pt-24 pb-8">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            AI Growth For Cosmetic Dental Clinics
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-white/50 max-w-2xl mx-auto"
          >
            Two automations that transform your practice. One captures and qualifies every lead. The other turns satisfied patients into your marketing engine.
          </motion.p>
        </div>
      </section>

      {/* SYSTEM 1: Automated Booking & Qualification */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            {/* Left: Content */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
                  <Calendar className="w-4 h-4 text-blue-400" />
                  <span className="text-sm text-blue-400 font-medium">System 1</span>
                </div>

                <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  Automated Booking & Qualification
                </h3>

                <p className="text-lg text-white/50 mb-8">
                  The moment someone books on your website, the system takes over. No more manual data entry. No more missed follow-ups. Every lead is captured, qualified, and ready for consultation.
                </p>

                {/* Key Stats */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="p-4 rounded-xl bg-gradient-to-br from-blue-500/10 to-transparent border border-blue-500/20"
                  >
                    <div className="text-3xl font-bold text-blue-400 mb-1">
                      <AnimatedNumber value={30} suffix="s" />
                    </div>
                    <p className="text-sm text-white/40">Average Response Time</p>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="p-4 rounded-xl bg-gradient-to-br from-green-500/10 to-transparent border border-green-500/20"
                  >
                    <div className="text-3xl font-bold text-green-400 mb-1">
                      <AnimatedNumber value={89} suffix="%" />
                    </div>
                    <p className="text-sm text-white/40">Lead Capture Rate</p>
                  </motion.div>
                </div>

                {/* Features List */}
                <div className="space-y-4">
                  {[
                    { icon: Zap, text: 'Instant SMS + email confirmation', highlight: 'Under 30 seconds' },
                    { icon: UserCheck, text: 'Smart intake forms capture smile goals', highlight: 'Pre-qualified leads' },
                    { icon: Bot, text: 'Auto-sync to your patient management system', highlight: 'Zero manual entry' },
                    { icon: Phone, text: '24/7 booking capability', highlight: 'Never miss a lead' },
                  ].map((feature, index) => (
                    <motion.div
                      key={feature.text}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 * index, duration: 0.5 }}
                      className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-blue-500/20 transition-colors group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-500/20 transition-colors">
                        <feature.icon className="w-5 h-5 text-blue-400" />
                      </div>
                      <div>
                        <p className="text-white font-medium">{feature.text}</p>
                        <p className="text-sm text-blue-400">{feature.highlight}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right: Visual Demo */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative rounded-2xl bg-gradient-to-br from-blue-500/10 via-transparent to-transparent border border-white/10 p-8 overflow-hidden">
                {/* Animated glow */}
                <motion.div
                  animate={{ 
                    opacity: [0.5, 1, 0.5],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full blur-[80px]"
                />

                {/* Mock notification flow */}
                <div className="relative z-10 space-y-4">
                  {/* Patient books */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="p-4 rounded-xl bg-black/50 border border-white/10"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
                        <Calendar className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-white/40">New Booking</p>
                        <p className="text-white font-medium">Sarah M. booked a consultation</p>
                      </div>
                    </div>
                    <p className="text-xs text-white/30">Just now</p>
                  </motion.div>

                  {/* SMS sent */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className="p-4 rounded-xl bg-black/50 border border-green-500/20 ml-8"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                        <Send className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-green-400">SMS Sent</p>
                        <p className="text-white text-sm">&quot;Hi Sarah! Your consultation is confirmed...&quot;</p>
                      </div>
                    </div>
                    <p className="text-xs text-white/30">2 seconds later</p>
                  </motion.div>

                  {/* Intake form */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.7 }}
                    className="p-4 rounded-xl bg-black/50 border border-purple-500/20 ml-4"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center">
                        <UserCheck className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-purple-400">Intake Completed</p>
                        <p className="text-white text-sm">Interested in: Veneers, Whitening</p>
                      </div>
                    </div>
                    <p className="text-xs text-white/30">5 minutes later</p>
                  </motion.div>

                  {/* PMS sync */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.9 }}
                    className="p-4 rounded-xl bg-black/50 border border-blue-500/20"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-blue-400">Synced to Dentrix</p>
                        <p className="text-white text-sm">Patient record created automatically</p>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Result badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.1 }}
                  className="mt-6 p-4 rounded-xl bg-gradient-to-r from-green-500/20 to-blue-500/20 border border-green-500/30"
                >
                  <div className="flex items-center gap-3">
                    <BadgeCheck className="w-6 h-6 text-green-400" />
                    <div>
                      <p className="text-green-400 font-semibold">Lead Qualified & Ready</p>
                      <p className="text-sm text-white/50">Total time: 5 minutes • Zero staff involvement</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      {/* SYSTEM 2: Smart Feedback & Review Automation */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            {/* Left: Visual Demo */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative order-2 lg:order-1"
            >
              <div className="relative rounded-2xl bg-gradient-to-br from-yellow-500/10 via-transparent to-transparent border border-white/10 p-8 overflow-hidden">
                {/* Animated glow */}
                <motion.div
                  animate={{ 
                    opacity: [0.5, 1, 0.5],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute top-0 left-0 w-64 h-64 bg-yellow-500/20 rounded-full blur-[80px]"
                />

                {/* Review flow visualization */}
                <div className="relative z-10">
                  {/* Happy path */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="mb-6"
                  >
                    <p className="text-sm text-white/40 mb-4 flex items-center gap-2">
                      <ThumbsUp className="w-4 h-4 text-green-400" />
                      Happy Patient Flow
                    </p>
                    <div className="space-y-3">
                      <div className="p-3 rounded-lg bg-black/50 border border-green-500/20">
                        <p className="text-sm text-white">&quot;How was your visit?&quot;</p>
                        <div className="flex gap-1 mt-2">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star key={star} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                          ))}
                        </div>
                      </div>
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 }}
                        className="p-3 rounded-lg bg-black/50 border border-yellow-500/20 ml-8"
                      >
                        <p className="text-sm text-yellow-400">Automatic thank you + discount sent</p>
                        <p className="text-xs text-white/40 mt-1">&quot;Thanks for the 5 stars! Here&apos;s 10% off your next visit...&quot;</p>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.7 }}
                        className="p-3 rounded-lg bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30"
                      >
                        <div className="flex items-center gap-2">
                          <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                          <p className="text-sm text-white font-medium">Direct link to Google Review</p>
                        </div>
                        <p className="text-xs text-white/40 mt-1">One-click review submission</p>
                      </motion.div>
                    </div>
                  </motion.div>

                  {/* Unhappy path */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.9 }}
                  >
                    <p className="text-sm text-white/40 mb-4 flex items-center gap-2">
                      <Shield className="w-4 h-4 text-blue-400" />
                      Reputation Protection
                    </p>
                    <div className="p-4 rounded-lg bg-black/50 border border-blue-500/20">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                          <MessageSquare className="w-4 h-4 text-blue-400" />
                        </div>
                        <div>
                          <p className="text-sm text-blue-400">Low rating detected</p>
                          <p className="text-white text-sm">Task created for office manager</p>
                        </div>
                      </div>
                      <p className="text-xs text-white/40">Patient concern addressed privately before public review</p>
                    </div>
                  </motion.div>
                </div>

                {/* Results */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.1 }}
                  className="mt-6 grid grid-cols-2 gap-4"
                >
                  <div className="p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-center">
                    <div className="text-2xl font-bold text-yellow-400">+127</div>
                    <p className="text-xs text-white/40">New Reviews/Year</p>
                  </div>
                  <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-center">
                    <div className="text-2xl font-bold text-green-400">4.9★</div>
                    <p className="text-xs text-white/40">Average Rating</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Right: Content */}
            <div className="order-1 lg:order-2">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/20 mb-6">
                  <Star className="w-4 h-4 text-yellow-400" />
                  <span className="text-sm text-yellow-400 font-medium">System 2</span>
                </div>

                <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  Smart Feedback & Review Automation
                </h3>

                <p className="text-lg text-white/50 mb-8">
                  Every satisfied patient becomes a marketing asset. The system automatically requests feedback, rewards happy patients, and protects your reputation from negative reviews—all on autopilot.
                </p>

                {/* Key Stats */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="p-4 rounded-xl bg-gradient-to-br from-yellow-500/10 to-transparent border border-yellow-500/20"
                  >
                    <div className="text-3xl font-bold text-yellow-400 mb-1">
                      <AnimatedNumber value={312} suffix="%" />
                    </div>
                    <p className="text-sm text-white/40">More Reviews Generated</p>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="p-4 rounded-xl bg-gradient-to-br from-blue-500/10 to-transparent border border-blue-500/20"
                  >
                    <div className="text-3xl font-bold text-blue-400 mb-1">
                      <AnimatedNumber value={94} suffix="%" />
                    </div>
                    <p className="text-sm text-white/40">Negative Reviews Prevented</p>
                  </motion.div>
                </div>

                {/* Features List */}
                <div className="space-y-4">
                  {[
                    { icon: Star, text: 'Automated feedback requests after every visit', highlight: 'Perfect timing' },
                    { icon: ThumbsUp, text: 'Happy patients → Thank you + discount + review link', highlight: 'Turn fans into advocates' },
                    { icon: Shield, text: 'Unhappy patients → Private resolution first', highlight: 'Protect your reputation' },
                    { icon: TrendingUp, text: 'Track rating trends and patient sentiment', highlight: 'Real-time insights' },
                  ].map((feature, index) => (
                    <motion.div
                      key={feature.text}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 * index, duration: 0.5 }}
                      className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-yellow-500/20 transition-colors group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-yellow-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-yellow-500/20 transition-colors">
                        <feature.icon className="w-5 h-5 text-yellow-400" />
                      </div>
                      <div>
                        <p className="text-white font-medium">{feature.text}</p>
                        <p className="text-sm text-yellow-400">{feature.highlight}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ROI Calculator Section */}
      <section className="py-20 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              The Math Is Simple
            </h2>
            <p className="text-white/50">
              One additional veneer case pays for months of automation.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 p-8"
          >
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="w-16 h-16 rounded-2xl bg-blue-500/10 flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-8 h-8 text-blue-400" />
                </div>
                <p className="text-white/40 text-sm mb-2">Leads Captured Monthly</p>
                <p className="text-4xl font-bold text-white">+15</p>
              </div>
              <div>
                <div className="w-16 h-16 rounded-2xl bg-green-500/10 flex items-center justify-center mx-auto mb-4">
                  <UserCheck className="w-8 h-8 text-green-400" />
                </div>
                <p className="text-white/40 text-sm mb-2">Additional Cases Closed</p>
                <p className="text-4xl font-bold text-white">+3</p>
              </div>
              <div>
                <div className="w-16 h-16 rounded-2xl bg-yellow-500/10 flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="w-8 h-8 text-yellow-400" />
                </div>
                <p className="text-white/40 text-sm mb-2">Revenue Impact</p>
                <p className="text-4xl font-bold text-green-400">+$15K</p>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-white/10 text-center">
              <p className="text-white/50 mb-2">Conservative estimate based on average cosmetic case value</p>
              <p className="text-2xl font-bold text-white">
                ROI: <span className="text-green-400">10-15x</span> your investment
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Common Questions</h2>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="border border-white/5 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full p-5 flex items-center justify-between text-left hover:bg-white/[0.02] transition-colors"
                >
                  <span className="font-medium text-white">{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 text-white/50 transition-transform ${openFaq === index ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === index && (
                  <div className="px-5 pb-5">
                    <p className="text-white/50">{faq.answer}</p>
                  </div>
                )}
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
              Ready to automate your growth?
            </h2>
            <p className="text-white/50 mb-8">
              Book a demo and see exactly how these systems will work for your clinic.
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

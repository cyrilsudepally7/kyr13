'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import Link from 'next/link'
import { 
  ArrowRight, 
  ArrowDown,
  Calendar, 
  Star,
  Check,
  ChevronDown,
  Zap,
  Clock,
  MessageSquare,
  Bot,
  Send,
  UserCheck,
  BadgeCheck,
  DollarSign,
  Phone,
  ThumbsUp,
  Shield,
  AlertCircle,
  Users,
  TrendingUp,
  Eye,
  Bell,
  BarChart3,
  Sparkles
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
    question: 'What patient management systems does VeneerOS integrate with?',
    answer: 'VeneerOS integrates with most major dental PMS systems including Dentrix, Eaglesoft, Open Dental, Curve Dental, and others. We\'ll confirm compatibility and integration specifics on the demo call.',
  },
  {
    question: 'How long does it take to set up VeneerOS?',
    answer: 'Most clinics are live within 2-3 weeks. This includes PMS integration, workflow customization, and team training. Complex multi-location setups may take 4-6 weeks.',
  },
  {
    question: 'Will VeneerOS replace my front desk staff?',
    answer: 'No. VeneerOS doesn\'t replace your team—it multiplies their impact. Your staff can focus on high-value patient interactions and case presentations while automation handles the repetitive tasks like reminders, follow-ups, and review requests.',
  },
  {
    question: 'How does VeneerOS handle HIPAA and patient privacy?',
    answer: 'We design workflows to minimize sensitive data in messaging. Patient health information stays in your PMS. We\'ll review your specific compliance requirements during the demo to ensure VeneerOS fits your practice\'s privacy policies.',
  },
  {
    question: 'What happens when a patient leaves negative feedback?',
    answer: 'The system intelligently routes negative feedback to your team for personal intervention before it becomes a public review. This protects your online reputation while giving you a chance to resolve issues privately.',
  },
  {
    question: 'Is VeneerOS only for veneer-focused practices?',
    answer: 'VeneerOS is optimized for cosmetic dental clinics where veneers are a significant revenue driver. If veneers, smile makeovers, or high-value cosmetic cases are a core part of your practice, VeneerOS is built for you.',
  },
]

export default function VeneerOSPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const scrollToWorkflow = () => {
    document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[800px] bg-gradient-radial from-purple-500/10 via-blue-500/5 to-transparent blur-[120px]" />
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute top-20 right-20 w-64 h-64 bg-purple-500/20 rounded-full blur-[100px]"
          />
          <motion.div
            animate={{ 
              scale: [1.2, 1, 1.2],
              opacity: [0.2, 0.4, 0.2]
            }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute bottom-20 left-20 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px]"
          />
        </div>

        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 mb-8"
          >
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-purple-300">A KYR Scaling Solution</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6"
          >
            Veneer<span className="text-gradient">OS</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-xl md:text-2xl text-white/60 max-w-3xl mx-auto mb-4"
          >
            The operating system for veneer revenue. Capture every lead, convert more consults, and turn happy patients into 5-star reviews—automatically.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-sm text-white/40 mb-10"
          >
            Built exclusively for veneer-focused cosmetic dental clinics.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4 mb-16"
          >
            <Link
              href="/optin"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-medium rounded-full hover:bg-white/90 transition-all duration-300 hover:scale-[1.02]"
            >
              See If You Qualify
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <button
              onClick={scrollToWorkflow}
              className="inline-flex items-center gap-2 px-8 py-4 border border-white/20 text-white font-medium rounded-full hover:bg-white/5 hover:border-white/30 transition-all duration-300"
            >
              See How It Works
              <ArrowDown className="w-4 h-4" />
            </button>
          </motion.div>

          {/* KPI Tiles */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {[
              { value: '<30s', label: 'Lead Response', icon: Zap },
              { value: '24/7', label: 'Lead Capture', icon: Clock },
              { value: 'More', label: 'Consults Booked', icon: Calendar },
              { value: 'More', label: '5-Star Reviews', icon: Star },
            ].map((kpi, index) => (
              <motion.div
                key={kpi.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                className="p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-colors"
              >
                <kpi.icon className="w-5 h-5 text-purple-400 mb-2 mx-auto" />
                <p className="text-2xl font-bold text-white">{kpi.value}</p>
                <p className="text-sm text-white/40">{kpi.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* The Problem Section */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              The Veneer Revenue Problem
            </h2>
            <p className="text-white/50 max-w-2xl mx-auto">
              Most cosmetic dental clinics lose veneer revenue to the same preventable issues.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Phone, title: 'Missed Calls', description: 'High-value leads calling after hours or during busy times—gone forever.' },
              { icon: Clock, title: 'Slow Response Times', description: 'Leads expect instant responses. Delays kill conversions.' },
              { icon: Users, title: 'Unqualified Consults', description: 'Time wasted on patients who aren\'t serious about veneers.' },
              { icon: AlertCircle, title: 'No-Shows', description: 'Booked consults that never show up = lost chair time and revenue.' },
              { icon: Star, title: 'Weak Review Velocity', description: 'Happy patients leave without leaving reviews. Your reputation stalls.' },
              { icon: Eye, title: 'Zero Visibility', description: 'No insight into where leads come from or why they don\'t convert.' },
            ].map((problem, index) => (
              <motion.div
                key={problem.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="p-6 rounded-xl bg-red-500/5 border border-red-500/10 hover:border-red-500/20 transition-colors"
              >
                <problem.icon className="w-8 h-8 text-red-400/70 mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">{problem.title}</h3>
                <p className="text-white/50 text-sm">{problem.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What VeneerOS Includes (Modules) */}
      <section className="py-20 border-t border-white/5 bg-gradient-to-b from-transparent via-purple-500/[0.02] to-transparent">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              What VeneerOS Includes
            </h2>
            <p className="text-white/50 max-w-2xl mx-auto">
              Four integrated modules working together to maximize your veneer revenue.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Module 1: Lead Capture & Qualification */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 rounded-2xl bg-gradient-to-br from-blue-500/10 to-transparent border border-blue-500/20"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                  <UserCheck className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <span className="text-sm text-blue-400 font-medium">Module 1</span>
                  <h3 className="text-xl font-bold text-white">Lead Capture & Veneer Qualification</h3>
                </div>
              </div>
              <p className="text-white/60 mb-6">
                Capture every potential veneer patient—24/7—with instant response and smart qualification.
              </p>
              <ul className="space-y-3">
                {[
                  'Instant SMS + email confirmation on booking',
                  'Smart intake forms capture smile goals & veneer intent',
                  'Auto-sync to your PMS (zero manual entry)',
                  '24/7 lead capture—never miss an after-hours inquiry',
                  'Lead scoring based on treatment interest',
                ].map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-blue-400 mt-1 flex-shrink-0" />
                    <span className="text-white/70 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Module 2: Smart Follow-Up & Show-Up System */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 rounded-2xl bg-gradient-to-br from-green-500/10 to-transparent border border-green-500/20"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                  <Bell className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <span className="text-sm text-green-400 font-medium">Module 2</span>
                  <h3 className="text-xl font-bold text-white">Smart Follow-Up & Show-Up System</h3>
                </div>
              </div>
              <p className="text-white/60 mb-6">
                Reduce no-shows and increase consult attendance with automated reminders and follow-ups.
              </p>
              <ul className="space-y-3">
                {[
                  'Missed-call text-back within seconds',
                  'Automated appointment reminder sequence',
                  'Confirmation request 24 hours before',
                  'Easy reschedule links (not just cancellation)',
                  'No-show follow-up to recapture lost appointments',
                ].map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                    <span className="text-white/70 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Module 3: Review & Reputation Engine */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="p-8 rounded-2xl bg-gradient-to-br from-yellow-500/10 to-transparent border border-yellow-500/20"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center">
                  <Star className="w-6 h-6 text-yellow-400" />
                </div>
                <div>
                  <span className="text-sm text-yellow-400 font-medium">Module 3</span>
                  <h3 className="text-xl font-bold text-white">Review & Reputation Engine</h3>
                </div>
              </div>
              <p className="text-white/60 mb-6">
                Turn every happy veneer patient into a 5-star review—automatically.
              </p>
              <ul className="space-y-3">
                {[
                  'Automated feedback request after every visit',
                  'Happy patients → thank you + discount + Google review link',
                  'Unhappy patients → private resolution (before public review)',
                  'Direct Google review link for one-tap submission',
                  'Track rating trends and patient sentiment over time',
                ].map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-yellow-400 mt-1 flex-shrink-0" />
                    <span className="text-white/70 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Module 4: Visibility / Insights */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="p-8 rounded-2xl bg-gradient-to-br from-purple-500/10 to-transparent border border-purple-500/20"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <span className="text-sm text-purple-400 font-medium">Module 4</span>
                  <h3 className="text-xl font-bold text-white">Visibility & Insights Dashboard</h3>
                </div>
              </div>
              <p className="text-white/60 mb-6">
                Know exactly what's working and where your veneer revenue is coming from.
              </p>
              <ul className="space-y-3">
                {[
                  'Lead source tracking (know which channels convert)',
                  'Consults booked vs. show rate metrics',
                  'Review count and average rating trends',
                  'Conversion funnel visibility',
                  'Weekly performance summary delivered to your inbox',
                ].map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-purple-400 mt-1 flex-shrink-0" />
                    <span className="text-white/70 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works (Timeline) */}
      <section id="how-it-works" className="py-20 border-t border-white/5 scroll-mt-24">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              How VeneerOS Works
            </h2>
            <p className="text-white/50 max-w-2xl mx-auto">
              From lead to review—an automated patient journey.
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/50 via-purple-500/50 to-yellow-500/50" />

            {[
              {
                step: 1,
                title: 'New Lead Arrives',
                description: 'Patient calls or submits a booking request on your website.',
                action: 'VeneerOS responds instantly with SMS + email confirmation.',
                icon: Phone,
                color: 'blue',
                time: '< 30 seconds',
              },
              {
                step: 2,
                title: 'Smart Intake Captures Intent',
                description: 'Patient completes intake form capturing smile goals and veneer interest.',
                action: 'Data syncs to your PMS. Your team sees qualified leads only.',
                icon: UserCheck,
                color: 'green',
                time: '5 minutes',
              },
              {
                step: 3,
                title: 'Reminders Reduce No-Shows',
                description: 'Automated reminder sequence ensures patient shows up.',
                action: 'Confirmation request + easy reschedule option.',
                icon: Bell,
                color: 'purple',
                time: '24h before',
              },
              {
                step: 4,
                title: 'Post-Visit Review Engine',
                description: 'After the consult, patient receives feedback request.',
                action: 'Happy → Google review link. Unhappy → private resolution ticket.',
                icon: Star,
                color: 'yellow',
                time: 'After visit',
              },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className={`relative flex items-center gap-8 mb-12 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                {/* Content */}
                <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                  <div className={`p-6 rounded-xl bg-${item.color}-500/5 border border-${item.color}-500/20 inline-block w-full md:max-w-md ${index % 2 === 0 ? 'md:ml-auto' : 'md:mr-auto'}`}>
                    <div className={`flex items-center gap-3 mb-3 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                      <span className="text-xs text-white/40 bg-white/5 px-2 py-1 rounded">{item.time}</span>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-white/50 text-sm mb-3">{item.description}</p>
                    <p className="text-white/70 text-sm">
                      <span className="text-white/40">→</span> {item.action}
                    </p>
                  </div>
                </div>

                {/* Step indicator */}
                <div className="hidden md:flex items-center justify-center w-16 h-16 rounded-full bg-[#0a0a0a] border-2 border-white/20 z-10">
                  <item.icon className={`w-6 h-6 text-${item.color}-400`} />
                </div>

                {/* Spacer for alignment */}
                <div className="hidden md:block flex-1" />
              </motion.div>
            ))}
          </div>

          {/* Event Log UI */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-16 p-6 rounded-2xl bg-[#0a0a0a] border border-white/10"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-sm text-white/40">VeneerOS Live Activity</span>
            </div>
            <div className="space-y-3">
              {[
                { time: '2:34 PM', event: 'New lead: Sarah M. submitted veneer consultation request', type: 'lead' },
                { time: '2:34 PM', event: 'Auto-response SMS sent to Sarah M.', type: 'sms' },
                { time: '2:39 PM', event: 'Intake form completed. Interest: Porcelain Veneers (6-8 teeth)', type: 'intake' },
                { time: '2:40 PM', event: 'Appointment booked: Thursday 10:00 AM. Synced to Dentrix.', type: 'booking' },
                { time: 'Yesterday', event: 'Review received: 5 stars from Michael T.', type: 'review' },
              ].map((log, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-4 p-3 rounded-lg bg-white/[0.02] border border-white/5"
                >
                  <span className="text-xs text-white/30 w-20 flex-shrink-0">{log.time}</span>
                  <span className="text-sm text-white/70">{log.event}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ROI Section */}
      <section className="py-20 border-t border-white/5 bg-gradient-to-b from-transparent via-green-500/[0.02] to-transparent">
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
              One additional veneer case can cover months of VeneerOS.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 p-8"
          >
            <div className="grid md:grid-cols-3 gap-8 text-center mb-8">
              <div>
                <div className="w-16 h-16 rounded-2xl bg-blue-500/10 flex items-center justify-center mx-auto mb-4">
                  <UserCheck className="w-8 h-8 text-blue-400" />
                </div>
                <p className="text-white/40 text-sm mb-2">Leads Captured Monthly</p>
                <p className="text-4xl font-bold text-white">
                  <AnimatedNumber value={15} prefix="+" />
                </p>
              </div>
              <div>
                <div className="w-16 h-16 rounded-2xl bg-green-500/10 flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-8 h-8 text-green-400" />
                </div>
                <p className="text-white/40 text-sm mb-2">Additional Cases Closed</p>
                <p className="text-4xl font-bold text-white">
                  <AnimatedNumber value={3} prefix="+" />
                </p>
              </div>
              <div>
                <div className="w-16 h-16 rounded-2xl bg-yellow-500/10 flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="w-8 h-8 text-yellow-400" />
                </div>
                <p className="text-white/40 text-sm mb-2">Revenue Impact</p>
                <p className="text-4xl font-bold text-green-400">
                  <AnimatedNumber value={15} prefix="+$" suffix="K" />
                </p>
              </div>
            </div>

            <div className="pt-8 border-t border-white/10 text-center">
              <p className="text-white/50 mb-2">Conservative estimate based on average veneer case value ($5,000)</p>
              <p className="text-2xl font-bold text-white">
                ROI: <span className="text-green-400">10-15x</span> your investment
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Frequently Asked Questions
            </h2>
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
                  aria-expanded={openFaq === index}
                >
                  <span className="font-medium text-white pr-4">{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 text-white/50 transition-transform flex-shrink-0 ${openFaq === index ? 'rotate-180' : ''}`} />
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

      {/* CTA Footer */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to grow your veneer revenue?
            </h2>
            <p className="text-white/50 mb-8 max-w-xl mx-auto">
              Built for veneer-focused cosmetic clinics. Fast setup. Measurable lift.
            </p>
            <Link
              href="/optin"
              className="group inline-flex items-center gap-2 px-10 py-5 bg-white text-black font-semibold text-lg rounded-full hover:bg-white/90 transition-all duration-300 hover:scale-[1.02]"
            >
              See If You Qualify
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <p className="text-sm text-white/30 mt-6">
              Limited spots available for Q1 onboarding.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const quizQuestions = [
  {
    id: 'consult_volume',
    question: 'How many veneer consultations do you book per month?',
    options: ['Less than 10', '10-25', '25-50', '50+'],
  },
  {
    id: 'missed_calls',
    question: 'Do you miss calls after hours?',
    options: ['Yes', 'No'],
  },
  {
    id: 'decision_maker',
    question: 'Are you the owner or decision maker?',
    options: ['Yes', 'No'],
  },
]

export default function OptInPage() {
  const [mounted, setMounted] = useState(false)
  const [step, setStep] = useState<'contact' | 'quiz' | 'complete'>('contact')
  const [contactInfo, setContactInfo] = useState({ name: '', email: '', phone: '' })
  const [quizIndex, setQuizIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (contactInfo.name && contactInfo.email && contactInfo.phone) {
      setStep('quiz')
    }
  }

  const handleAnswer = (answer: string) => {
    setAnswers({ ...answers, [quizQuestions[quizIndex].id]: answer })
    
    if (quizIndex < quizQuestions.length - 1) {
      setTimeout(() => setQuizIndex(quizIndex + 1), 200)
    } else {
      setTimeout(() => setStep('complete'), 200)
    }
  }

  if (!mounted) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center px-6 py-12">
        <div className="max-w-md w-full">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
            Stop losing veneer cases to missed calls.
          </h1>
          <p className="text-white/50 mb-8">
            Free 14-Day Trial — Enrollment Closes March 10
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-6 py-12">
      <div className="max-w-md w-full">
        <AnimatePresence mode="wait">
          {step === 'contact' && (
            <motion.div
              key="contact"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
                Stop losing veneer cases to missed calls.
              </h1>
              <p className="text-white/50 mb-8">
                Free 14-Day Trial — Enrollment Closes March 10
              </p>

              <form onSubmit={handleContactSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="Name"
                  value={contactInfo.name}
                  onChange={(e) => setContactInfo({ ...contactInfo, name: e.target.value })}
                  required
                  className="w-full px-4 py-4 bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:border-white/30 focus:outline-none"
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={contactInfo.email}
                  onChange={(e) => setContactInfo({ ...contactInfo, email: e.target.value })}
                  required
                  className="w-full px-4 py-4 bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:border-white/30 focus:outline-none"
                />
                <input
                  type="tel"
                  placeholder="Phone"
                  value={contactInfo.phone}
                  onChange={(e) => setContactInfo({ ...contactInfo, phone: e.target.value })}
                  required
                  className="w-full px-4 py-4 bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:border-white/30 focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-white text-black font-semibold hover:bg-white/90 transition-colors"
                >
                  Continue
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              <p className="text-white/30 text-sm mt-6 text-center">
                Limited Beta — Only Select Clinics Accepted
              </p>
            </motion.div>
          )}

          {step === 'quiz' && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex gap-2 mb-8">
                {quizQuestions.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1 flex-1 ${i <= quizIndex ? 'bg-white' : 'bg-white/20'}`}
                  />
                ))}
              </div>

              <p className="text-white/40 text-sm mb-2">
                Question {quizIndex + 1} of {quizQuestions.length}
              </p>
              <h2 className="text-2xl font-bold mb-6">
                {quizQuestions[quizIndex].question}
              </h2>
              <div className="space-y-3">
                {quizQuestions[quizIndex].options.map((option) => (
                  <button
                    key={option}
                    onClick={() => handleAnswer(option)}
                    className="w-full text-left px-5 py-4 border border-white/20 hover:border-white/40 hover:bg-white/5 transition-all"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 'complete' && (
            <motion.div
              key="complete"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="text-center"
            >
              <div className="w-16 h-16 border-2 border-white rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold mb-4">
                You're on the list.
              </h2>
              <p className="text-white/50 text-lg">
                We'll reach out to you very shortly.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <p className="text-white/20 text-xs text-center mt-12">
          © {new Date().getFullYear()} KYR Scaling LLC
        </p>
      </div>
    </div>
  )
}

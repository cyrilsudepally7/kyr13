'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Play, Mail, CheckCircle, AlertCircle } from 'lucide-react'

export default function PlinthosPage() {
  const [mounted, setMounted] = useState(false)
  const [email, setEmail] = useState('')
  const [step, setStep] = useState<'login' | 'verify' | 'success'>('login')
  const [error, setError] = useState('')
  const [verificationCode, setVerificationCode] = useState('')

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    
    // Validate UTD email
    if (!email.endsWith('@utdallas.edu')) {
      setError('Please use your @utdallas.edu email address')
      return
    }
    
    // Simulate sending verification email
    setStep('verify')
  }

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate verification
    if (verificationCode.length === 6) {
      setStep('success')
    } else {
      setError('Please enter a valid 6-digit code')
    }
  }

  if (!mounted) {
    return (
      <div className="min-h-screen bg-black" />
    )
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-20 md:py-32">
        {/* Logo/Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
            PlinthOS
          </h1>
          <p className="text-lg text-white/50">
            Giving away all my knowledge about Student Org Website Building FOR FREE.
          </p>
        </motion.div>

        {/* Video Sales Letter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-16"
        >
          <div className="relative aspect-video bg-white/5 border border-white/10 rounded-lg overflow-hidden">
            {/* Video Placeholder - Replace with actual video embed */}
            <div className="absolute inset-0 flex items-center justify-center">
              <button className="group flex items-center justify-center w-20 h-20 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                <Play className="w-8 h-8 text-white ml-1" />
              </button>
            </div>
            {/* Uncomment and add your video URL here */}
            {/* 
            <iframe
              src="YOUR_VIDEO_URL"
              className="absolute inset-0 w-full h-full"
              allow="autoplay; fullscreen"
              allowFullScreen
            />
            */}
          </div>
        </motion.div>

        {/* Login Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-md mx-auto"
        >
          {step === 'login' && (
            <div>
              <h2 className="text-2xl font-bold text-center mb-2">
                Get Started
              </h2>
              <p className="text-white/50 text-center mb-8">
                Login with your UTD email to access PlinthOS
              </p>

              <form onSubmit={handleEmailSubmit} className="space-y-4">
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                  <input
                    type="email"
                    placeholder="@utdallas.edu email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      setError('')
                    }}
                    required
                    className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-white/40 focus:border-white/30 focus:outline-none"
                  />
                </div>
                
                {error && (
                  <div className="flex items-center gap-2 text-red-400 text-sm">
                    <AlertCircle className="w-4 h-4" />
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-white text-black font-semibold rounded-lg hover:bg-white/90 transition-colors"
                >
                  Continue with UTD Email
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              <p className="text-white/30 text-xs text-center mt-4">
                Only @utdallas.edu email addresses are accepted
              </p>
            </div>
          )}

          {step === 'verify' && (
            <div>
              <h2 className="text-2xl font-bold text-center mb-2">
                Check your email
              </h2>
              <p className="text-white/50 text-center mb-8">
                We sent a verification code to<br />
                <span className="text-white">{email}</span>
              </p>

              <form onSubmit={handleVerify} className="space-y-4">
                <input
                  type="text"
                  placeholder="Enter 6-digit code"
                  value={verificationCode}
                  onChange={(e) => {
                    setVerificationCode(e.target.value.replace(/\D/g, '').slice(0, 6))
                    setError('')
                  }}
                  maxLength={6}
                  className="w-full px-4 py-4 bg-white/5 border border-white/10 rounded-lg text-white text-center text-2xl tracking-[0.5em] placeholder:text-white/40 placeholder:tracking-normal placeholder:text-base focus:border-white/30 focus:outline-none"
                />
                
                {error && (
                  <div className="flex items-center justify-center gap-2 text-red-400 text-sm">
                    <AlertCircle className="w-4 h-4" />
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-white text-black font-semibold rounded-lg hover:bg-white/90 transition-colors"
                >
                  Verify
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              <button
                onClick={() => setStep('login')}
                className="w-full text-white/50 text-sm mt-4 hover:text-white transition-colors"
              >
                Use a different email
              </button>
            </div>
          )}

          {step === 'success' && (
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-8 h-8 text-green-400" />
              </div>
              <h2 className="text-2xl font-bold mb-2">
                You're in!
              </h2>
              <p className="text-white/50">
                Welcome to PlinthOS. We'll redirect you shortly.
              </p>
            </div>
          )}
        </motion.div>

        {/* Social Proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-20 text-center"
        >
          <p className="text-white/40 text-sm mb-6">
            Trusted by 20+ student organizations at UT Dallas
          </p>
          <div className="flex items-center justify-center gap-8 opacity-50">
            {/* Placeholder logos - replace with actual org logos */}
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="w-12 h-12 rounded-lg bg-white/10"
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="py-8 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-white/30 text-sm">
            © {new Date().getFullYear()} KYR Scaling LLC. All rights reserved.
          </p>
          <p className="text-white/20 text-xs mt-1">
            A KYR Scaling Solution
          </p>
        </div>
      </footer>
    </div>
  )
}

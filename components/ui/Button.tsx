'use client'

import { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

interface ButtonProps {
  children: ReactNode
  className?: string
  href?: string
  arrow?: boolean
  size?: 'sm' | 'md' | 'lg'
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  onClick?: () => void
}

export function PrimaryButton({
  children,
  className,
  href,
  arrow = true,
  size = 'md',
  type = 'button',
  disabled,
  onClick,
}: ButtonProps) {
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  const content = (
    <motion.span
      className={cn(
        'inline-flex items-center gap-2 font-medium rounded-xl',
        'bg-white',
        'text-black shadow-glow-sm',
        'transition-all duration-300',
        'hover:shadow-glow hover:bg-opacity-90',
        disabled && 'opacity-50 cursor-not-allowed',
        sizes[size],
        className
      )}
      whileHover={disabled ? {} : { scale: 1.02 }}
      whileTap={disabled ? {} : { scale: 0.98 }}
    >
      {children}
      {arrow && <ArrowRight className="w-4 h-4" />}
    </motion.span>
  )

  if (href) {
    return <Link href={href}>{content}</Link>
  }

  return <button type={type} disabled={disabled} onClick={onClick}>{content}</button>
}

export function SecondaryButton({
  children,
  className,
  href,
  arrow = false,
  size = 'md',
  type = 'button',
  disabled,
  onClick,
}: ButtonProps) {
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  const content = (
    <motion.span
      className={cn(
        'inline-flex items-center gap-2 font-medium rounded-xl',
        'bg-surface border border-border-light',
        'text-text-primary',
        'transition-all duration-300',
        'hover:bg-surface-light hover:border-border-accent',
        disabled && 'opacity-50 cursor-not-allowed',
        sizes[size],
        className
      )}
      whileHover={disabled ? {} : { scale: 1.02 }}
      whileTap={disabled ? {} : { scale: 0.98 }}
    >
      {children}
      {arrow && <ArrowRight className="w-4 h-4" />}
    </motion.span>
  )

  if (href) {
    return <Link href={href}>{content}</Link>
  }

  return <button type={type} disabled={disabled} onClick={onClick}>{content}</button>
}

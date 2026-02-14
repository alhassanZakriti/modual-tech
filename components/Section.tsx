import React from 'react'

interface SectionProps {
  children: React.ReactNode
  className?: string
  background?: 'white' | 'gray'
}

export default function Section({ children, className = '', background = 'white' }: SectionProps) {
  const bgClass = background === 'gray' ? 'bg-neutral-900' : 'bg-neutral-950'
  
  return (
    <section className={`py-24 ${bgClass} ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  )
}

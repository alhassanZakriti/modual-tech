import React from 'react'

interface SectionHeaderProps {
  title: string
  subtitle?: string
  centered?: boolean
}

export default function SectionHeader({ title, subtitle, centered = false }: SectionHeaderProps) {
  const alignment = centered ? 'text-center' : 'text-left'
  
  return (
    <div className={`mb-12 ${alignment}`}>
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg text-secondary-400 max-w-3xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  )
}

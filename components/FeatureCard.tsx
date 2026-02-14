import React from 'react'
import { LucideIcon } from 'lucide-react'

interface FeatureCardProps {
  icon: LucideIcon
  title: string
  description: string
  variant?: 'default' | 'primary'
}

export default function FeatureCard({ 
  icon: Icon, 
  title, 
  description, 
  variant = 'default' 
}: FeatureCardProps) {
  return (
    <div className="group relative overflow-hidden">
      {/* Hover gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/0 via-primary-500/0 to-accent-500/0 group-hover:from-primary-500/10 group-hover:via-primary-500/5 group-hover:to-accent-500/10 rounded-2xl transition-all duration-500"></div>
      
      <div className={`relative h-full rounded-2xl p-8 transition-all duration-300 group-hover:-translate-y-2 ${
        variant === 'primary' 
          ? 'bg-gradient-to-br from-primary-600 to-accent-600 border border-primary-500/20 shadow-xl shadow-primary-500/20' 
          : 'bg-neutral-900/50 backdrop-blur-sm border border-neutral-800/50 group-hover:border-neutral-700/50 group-hover:shadow-xl group-hover:shadow-primary-500/10'
      }`}>
        {/* Icon */}
        <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl mb-6 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 ${
          variant === 'primary'
            ? 'bg-white/20 backdrop-blur-sm shadow-lg'
            : 'bg-gradient-to-br from-primary-500 to-accent-500 shadow-lg shadow-primary-500/30'
        }`}>
          <Icon className="h-7 w-7 text-white" />
        </div>
        
        {/* Content */}
        <h3 className={`text-xl font-semibold mb-3 transition-colors duration-300 ${
          variant === 'primary'
            ? 'text-white'
            : 'text-white group-hover:text-primary-400'
        }`}>
          {title}
        </h3>
        <p className={`leading-relaxed ${
          variant === 'primary'
            ? 'text-white/80'
            : 'text-neutral-400'
        }`}>
          {description}
        </p>
        
        {/* Decorative element */}
        <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 to-accent-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left ${
          variant === 'primary' ? 'opacity-50' : ''
        }`}></div>
      </div>
    </div>
  )
}

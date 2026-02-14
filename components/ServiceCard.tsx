import React from 'react'
import { LucideIcon } from 'lucide-react'
import { CheckCircle2 } from 'lucide-react'

interface ServiceCardProps {
  icon: LucideIcon
  title: string
  description: string
  features: readonly string[]
}

export default function ServiceCard({ icon: Icon, title, description, features }: ServiceCardProps) {
  return (
    <div className="group relative h-full">
      {/* Gradient border effect */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-primary-500 to-accent-500 rounded-2xl opacity-0 group-hover:opacity-100 blur transition-all duration-500"></div>
      
      <div className="relative h-full bg-neutral-900/90 backdrop-blur-sm rounded-2xl border border-neutral-800/50 p-8 transition-all duration-300 group-hover:border-transparent group-hover:-translate-y-1">
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-600 to-accent-600 mb-6 shadow-lg shadow-primary-500/30 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
          <Icon className="h-8 w-8 text-white" />
        </div>
        
        {/* Title & Description */}
        <h3 className="text-2xl font-bold text-white mb-4 group-hover:gradient-text transition-all duration-300">
          {title}
        </h3>
        <p className="text-neutral-400 mb-8 leading-relaxed">
          {description}
        </p>
        
        {/* Features List */}
        <ul className="space-y-4">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start group/item">
              <div className="flex-shrink-0 mt-0.5">
                <CheckCircle2 className="h-5 w-5 text-primary-400 group-hover/item:text-accent-400 group-hover/item:scale-110 transition-all" />
              </div>
              <span className="ml-3 text-neutral-300 text-sm leading-relaxed group-hover/item:text-white transition-colors">
                {feature}
              </span>
            </li>
          ))}
        </ul>
        
        {/* Decorative gradient */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>
    </div>
  )
}

'use client'

import { Award, Cloud, Shield, Activity } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

export default function Expertise() {
  const { t } = useLanguage()

  const expertiseItems = [
    {
      icon: Award,
      title: t.home.expertise.experience,
      description: t.home.expertise.experienceLabel,
      gradient: 'from-primary-500 to-primary-600',
      shadowColor: 'shadow-primary-500/30',
    },
    {
      icon: Cloud,
      title: t.home.expertise.azure,
      description: t.home.expertise.azureLabel,
      gradient: 'from-accent-500 to-accent-600',
      shadowColor: 'shadow-accent-500/30',
    },
    {
      icon: Shield,
      title: t.home.expertise.security,
      description: t.home.expertise.securityLabel,
      gradient: 'from-primary-600 to-accent-600',
      shadowColor: 'shadow-primary-500/30',
    },
    {
      icon: Activity,
      title: t.home.expertise.monitoring,
      description: t.home.expertise.monitoringLabel,
      gradient: 'from-accent-600 to-primary-600',
      shadowColor: 'shadow-accent-500/30',
    },
  ]

  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          {t.home.expertise.title}
        </h2>
        <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
          {t.home.expertise.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {expertiseItems.map((item, index) => {
          const Icon = item.icon
          return (
            <div
              key={index}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative card-hover text-center p-8">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${item.gradient} mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg ${item.shadowColor}`}>
                  <Icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-neutral-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

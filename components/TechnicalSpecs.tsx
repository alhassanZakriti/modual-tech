'use client'

import { CheckCircle2, Server } from 'lucide-react'

interface TechnicalSpecsProps {
  title: string
  specs: {
    [key: string]: string | readonly string[]
  }
  accentColor?: 'primary' | 'accent'
}

export default function TechnicalSpecs({ title, specs, accentColor = 'primary' }: TechnicalSpecsProps) {
  const colorClasses = accentColor === 'primary' 
    ? 'from-primary-500 to-primary-600 shadow-primary-500/30'
    : 'from-accent-500 to-accent-600 shadow-accent-500/30'

  const borderColor = accentColor === 'primary' ? 'border-primary-500/30' : 'border-accent-500/30'

  return (
    <div className="mt-12 max-w-5xl mx-auto">
      <div className="card-hover p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${colorClasses}`}>
            <Server className="h-6 w-6 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-white">{title}</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Object.entries(specs).map(([key, value]) => (
            <div key={key} className={`p-4 rounded-xl border ${borderColor} bg-white/5`}>
              {Array.isArray(value) ? (
                <div>
                  <p className="text-sm text-neutral-500 mb-3 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</p>
                  <ul className="space-y-2">
                    {value.map((item, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <CheckCircle2 className={`h-4 w-4 ${accentColor === 'primary' ? 'text-primary-400' : 'text-accent-400'} flex-shrink-0`} />
                        <span className="text-neutral-300 text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div>
                  <p className="text-sm text-neutral-500 mb-1 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</p>
                  <p className="text-white font-semibold">{value}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

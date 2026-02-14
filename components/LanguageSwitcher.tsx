'use client'

import React from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import { Globe } from 'lucide-react'

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()

  return (
    <div className="flex items-center space-x-2">
      <Globe className="h-4 w-4 text-secondary-400" />
      <button
        onClick={() => setLanguage('nl')}
        className={`text-sm font-medium transition-colors ${
          language === 'nl'
            ? 'text-primary-400'
            : 'text-secondary-400 hover:text-primary-400'
        }`}
      >
        NL
      </button>
      <span className="text-secondary-600">|</span>
      <button
        onClick={() => setLanguage('en')}
        className={`text-sm font-medium transition-colors ${
          language === 'en'
            ? 'text-primary-400'
            : 'text-secondary-400 hover:text-primary-400'
        }`}
      >
        EN
      </button>
    </div>
  )
}

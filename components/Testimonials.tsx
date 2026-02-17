'use client'

import { Star, Quote } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

export default function Testimonials() {
  const { t } = useLanguage()

  const testimonials = [
    t.home.testimonials.testimonial1,
    t.home.testimonials.testimonial2,
    t.home.testimonials.testimonial3,
  ]

  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          {t.home.testimonials.title}
        </h2>
        <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
          {t.home.testimonials.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="group relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-accent-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative card-hover p-8 h-full flex flex-col">
              {/* Quote Icon */}
              <div className="mb-6">
                <Quote className="h-10 w-10 text-primary-400 opacity-50" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-neutral-300 leading-relaxed mb-6 flex-grow italic">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="border-t border-white/10 pt-4">
                <p className="font-semibold text-white">{testimonial.author}</p>
                <p className="text-sm text-neutral-400">{testimonial.position}</p>
                <p className="text-sm text-primary-400">{testimonial.company}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

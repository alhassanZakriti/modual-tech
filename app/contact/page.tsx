'use client'

import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import Section from '@/components/Section'
import ContactForm from '@/components/ContactForm'
import { useLanguage } from '@/contexts/LanguageContext'

export default function ContactPage() {
  const { t } = useLanguage()
  
  return (
    <>
      {/* Hero Section - Modern */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 mesh-gradient"></div>
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-5"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 mb-6">
              <span className="text-sm font-medium text-neutral-300">{t.contact.hero.badge}</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              {t.contact.hero.title.split(' ').slice(0, -1).join(' ')} <span className="gradient-text">{t.contact.hero.title.split(' ').slice(-1)}</span>
            </h1>
            <p className="text-xl text-neutral-400 max-w-3xl mx-auto leading-relaxed">
              {t.contact.hero.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information & Form */}
      <Section background="white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">
              {t.contact.info.title}
            </h2>
            <p className="text-neutral-400 mb-10 leading-relaxed">
              {t.contact.info.description}
            </p>

            <div className="space-y-6">
              <div className="group flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 shadow-lg shadow-primary-500/30 group-hover:scale-110 transition-transform">
                    <MapPin className="h-7 w-7 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">{t.contact.info.address}</h3>
                  <p className="text-neutral-400 leading-relaxed">
                    {t.contact.info.addressValue.map((line, i) => (
                      <span key={i}>
                        {line}
                        {i < t.contact.info.addressValue.length - 1 && <br />}
                      </span>
                    ))}
                  </p>
                </div>
              </div>

              <div className="group flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-accent-500 to-accent-600 shadow-lg shadow-accent-500/30 group-hover:scale-110 transition-transform">
                    <Phone className="h-7 w-7 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">{t.contact.info.phone}</h3>
                  <p className="text-neutral-400">
                    <a href={`tel:${t.contact.info.phoneValue.replace(/\s/g, '')}`} className="hover:text-primary-400 transition-colors">
                      {t.contact.info.phoneValue}
                    </a>
                  </p>
                </div>
              </div>

              <div className="group flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-600 to-accent-600 shadow-lg shadow-primary-500/30 group-hover:scale-110 transition-transform">
                    <Mail className="h-7 w-7 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">{t.contact.info.email}</h3>
                  <p className="text-neutral-400">
                    <a href={`mailto:${t.contact.info.emailValue}`} className="hover:text-primary-400 transition-colors">
                      {t.contact.info.emailValue}
                    </a>
                  </p>
                </div>
              </div>

              <div className="group flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-accent-600 to-primary-600 shadow-lg shadow-accent-500/30 group-hover:scale-110 transition-transform">
                    <Clock className="h-7 w-7 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">{t.contact.info.hours}</h3>
                  <p className="text-neutral-400 leading-relaxed">
                    {t.contact.info.hoursValue}<br />
                    {t.contact.info.hoursWeekend}<br />
                    <span className="text-sm text-primary-400 font-medium">{t.contact.info.monitoring}</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 space-y-4">
              <div className="p-6 card rounded-2xl border-l-4 border-primary-500">
                <h3 className="text-lg font-semibold text-white mb-2">{t.contact.info.kvk}</h3>
                <p className="text-neutral-400">{t.contact.info.kvkValue}</p>
              </div>
              
              <div className="p-6 card rounded-2xl border-l-4 border-accent-500">
                <h3 className="text-lg font-semibold text-white mb-2">{t.contact.info.btw}</h3>
                <p className="text-neutral-400">{t.contact.info.btwValue}</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <div className="card-hover p-10 rounded-2xl">
              <h2 className="text-2xl font-bold text-white mb-8">
                {t.contact.form.title}
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </Section>

      {/* Stats Section */}
      <Section background="gray">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {t.contact.stats.title}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card-hover text-center p-8">
              <div className="text-5xl font-bold gradient-text mb-3">{t.contact.stats.stat1}</div>
              <p className="text-neutral-400 font-medium">{t.contact.stats.stat1Label}</p>
            </div>
            <div className="card-hover text-center p-8">
              <div className="text-5xl font-bold gradient-text mb-3">{t.contact.stats.stat2}</div>
              <p className="text-neutral-400 font-medium">{t.contact.stats.stat2Label}</p>
            </div>
            <div className="card-hover text-center p-8">
              <div className="text-5xl font-bold gradient-text mb-3" dangerouslySetInnerHTML={{ __html: t.contact.stats.stat3 }} />
              <p className="text-neutral-400 font-medium">{t.contact.stats.stat3Label}</p>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}

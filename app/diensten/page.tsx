'use client'

import Link from 'next/link'
import { Server, Cloud, Code, HeadphonesIcon, BarChart3, ArrowRight } from 'lucide-react'
import Section from '@/components/Section'
import ServiceCard from '@/components/ServiceCard'
import TechnicalSpecs from '@/components/TechnicalSpecs'
import { useLanguage } from '@/contexts/LanguageContext'

export default function DienstenPage() {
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
              <span className="text-sm font-medium text-neutral-300">{t.services.hero.badge}</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              {t.services.hero.title.split(' ').slice(0, -1).join(' ')} <span className="gradient-text">{t.services.hero.title.split(' ').slice(-1)}</span>
            </h1>
            <p className="text-xl text-neutral-400 max-w-3xl mx-auto leading-relaxed">
              {t.services.hero.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Managed Hosting */}
      <Section background="white">
        <div className="max-w-5xl mx-auto">
          <ServiceCard
            icon={Server}
            title={t.services.managedHosting.title}
            description={t.services.managedHosting.description}
            features={t.services.managedHosting.features}
          />
        </div>

        <div className="mt-12 bg-gradient-to-r from-primary-500/10 to-accent-500/10 border-l-4 border-primary-500 p-8 rounded-r-2xl max-w-5xl mx-auto backdrop-blur-sm">
          <p className="text-neutral-300 leading-relaxed">
            <strong className="text-primary-400 font-semibold">{t.services.managedHosting.whyTitle}</strong> {t.services.managedHosting.whyText}
          </p>
        </div>

        <TechnicalSpecs
          title={t.services.managedHosting.technical.title}
          specs={t.services.managedHosting.technical}
          accentColor="primary"
        />
      </Section>

      {/* Progress2Cloud */}
      <Section background="gray">
        <div className="max-w-5xl mx-auto">
          <ServiceCard
            icon={Cloud}
            title={t.services.progress2Cloud.title}
            description={t.services.progress2Cloud.description}
            features={t.services.progress2Cloud.features}
          />
        </div>

        <TechnicalSpecs
          title={t.services.progress2Cloud.technical.title}
          specs={t.services.progress2Cloud.technical}
          accentColor="accent"
        />

        <div className="mt-12 bg-gradient-to-r from-accent-500/10 to-primary-500/10 border-l-4 border-accent-500 p-8 rounded-r-2xl max-w-5xl mx-auto backdrop-blur-sm">
          <p className="text-neutral-300 leading-relaxed">
            <strong className="text-accent-400 font-semibold">{t.services.progress2Cloud.whyTitle}</strong> {t.services.progress2Cloud.whyText}
          </p>
        </div>
      </Section>

      {/* Applicatie- en Webontwikkeling */}
      <Section background="white">
        <div className="max-w-5xl mx-auto">
          <ServiceCard
            icon={Code}
            title={t.services.development.title}
            description={t.services.development.description}
            features={t.services.development.features}
          />
        </div>

        <div className="mt-12 bg-gradient-to-r from-primary-500/10 to-accent-500/10 border-l-4 border-primary-500 p-8 rounded-r-2xl max-w-5xl mx-auto backdrop-blur-sm">
          <p className="text-neutral-300 leading-relaxed">
            <strong className="text-primary-400 font-semibold">{t.services.development.whyTitle}</strong> {t.services.development.whyText}
          </p>
        </div>

        <TechnicalSpecs
          title={t.services.development.technical.title}
          specs={t.services.development.technical}
          accentColor="primary"
        />
      </Section>

      {/* Support */}
      <Section background="gray">
        <div className="max-w-5xl mx-auto">
          <ServiceCard
            icon={HeadphonesIcon}
            title={t.services.support.title}
            description={t.services.support.description}
            features={t.services.support.features}
          />
        </div>

        <div className="mt-12 bg-gradient-to-r from-accent-500/10 to-primary-500/10 border-l-4 border-accent-500 p-8 rounded-r-2xl max-w-5xl mx-auto backdrop-blur-sm">
          <p className="text-neutral-300 leading-relaxed">
            <strong className="text-accent-400 font-semibold">{t.services.support.whyTitle}</strong> {t.services.support.whyText}
          </p>
        </div>

        <TechnicalSpecs
          title={t.services.support.technical.title}
          specs={t.services.support.technical}
          accentColor="accent"
        />
      </Section>

      {/* Data Analytics */}
      <Section background="white">
        <div className="max-w-5xl mx-auto">
          <ServiceCard
            icon={BarChart3}
            title={t.services.dataAnalytics.title}
            description={t.services.dataAnalytics.description}
            features={t.services.dataAnalytics.features}
          />
        </div>

        <div className="mt-12 bg-gradient-to-r from-primary-500/10 to-accent-500/10 border-l-4 border-primary-500 p-8 rounded-r-2xl max-w-5xl mx-auto backdrop-blur-sm">
          <p className="text-neutral-300 leading-relaxed">
            <strong className="text-primary-400 font-semibold">{t.services.dataAnalytics.whyTitle}</strong> {t.services.dataAnalytics.whyText}
          </p>
        </div>

        <TechnicalSpecs
          title={t.services.dataAnalytics.technical.title}
          specs={t.services.dataAnalytics.technical}
          accentColor="primary"
        />
      </Section>

      {/* CTA Section - Modern */}
      <Section background="white">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary-600 via-primary-500 to-accent-600 p-16 text-center shadow-2xl">
          <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-10"></div>
          
          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              {t.services.cta.title}
            </h2>
            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
              {t.services.cta.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center rounded-xl bg-white px-8 py-4 text-lg font-semibold text-primary-600 shadow-xl transition-all hover:scale-105 hover:shadow-2xl"
              >
                Plan een gratis consult
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm border-2 border-white/30 px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-white/20"
              >
                Vraag een offerte aan
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}

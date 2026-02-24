'use client'

import Link from 'next/link'
import { Lightbulb, Heart, TrendingUp, Users, ArrowRight, CheckCircle2, Linkedin, Award, Shield } from 'lucide-react'
import Section from '@/components/Section'
import { useLanguage } from '@/contexts/LanguageContext'

export default function OverOnsPage() {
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
              <span className="text-sm font-medium text-neutral-300">{t.about.hero.badge}</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              {t.about.hero.title.split(' ').slice(0, -2).join(' ')} <span className="gradient-text">{t.about.hero.title.split(' ').slice(-2).join(' ')}</span>
            </h1>
            <p className="text-xl text-neutral-400 max-w-3xl mx-auto leading-relaxed">
              {t.about.hero.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Introductie */}
      <Section background="white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">{t.about.intro.title}</h2>
          </div>
          <div className="space-y-6">
            <p className="text-xl leading-relaxed text-neutral-300">
              {t.about.intro.text1}
            </p>
            <p className="text-lg leading-relaxed text-neutral-400">
              {t.about.intro.text2}
            </p>
          </div>
        </div>
      </Section>

      {/* Team Section */}
      <Section background="white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t.about.team.title}</h2>
            <p className="text-xl text-neutral-400">{t.about.team.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {/* Team Member 1 */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-accent-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative card-hover p-8 text-center">
                {/* Avatar Placeholder */}
                <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-br from-primary-500 to-accent-600 mb-6 shadow-xl">
                  <span className="text-4xl font-bold text-white">AZ</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{t.about.team.member1.name}</h3>
                <p className="text-primary-400 font-semibold mb-4">{t.about.team.member1.role}</p>
                <p className="text-neutral-400 leading-relaxed mb-6">{t.about.team.member1.bio}</p>
                <a
                  href={t.about.team.member1.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary-400 hover:text-primary-300 transition-colors"
                >
                  <Linkedin className="h-5 w-5" />
                  <span className="text-sm font-medium">LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Placeholder for more team members */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-accent-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative card-hover p-8 text-center h-full flex flex-col items-center justify-center opacity-50">
                <Users className="h-16 w-16 text-neutral-500 mb-4" />
                <p className="text-neutral-500">Meer teamleden volgen</p>
              </div>
            </div>

            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-accent-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative card-hover p-8 text-center h-full flex flex-col items-center justify-center opacity-50">
                <Users className="h-16 w-16 text-neutral-500 mb-4" />
                <p className="text-neutral-500">Meer teamleden volgen</p>
              </div>
            </div>
          </div>

          {/* Certifications & KvK */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Certifications */}
            <div className="card-hover p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 shadow-lg shadow-primary-500/30">
                  <Award className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">{t.about.team.certifications.title}</h3>
              </div>
              <ul className="space-y-3">
                {t.about.team.certifications.items.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary-400 flex-shrink-0 mt-0.5" />
                    <span className="text-neutral-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Info */}
            <div className="card-hover p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-accent-500 to-accent-600 shadow-lg shadow-accent-500/30">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">Bedrijfsgegevens</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-neutral-500 mb-1">{t.about.team.kvkTitle}</p>
                  <p className="text-xl font-semibold text-white">{t.about.team.kvkNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-neutral-500 mb-1">{t.about.team.btwTitle}</p>
                  <p className="text-xl font-semibold text-white">{t.about.team.btwNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-neutral-500 mb-1">Gevestigd te</p>
                  <p className="text-white">Amsterdam, Nederland</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Ervaring Section */}
      <Section background="gray">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t.about.experience.title}</h2>
          <p className="text-xl text-neutral-400 max-w-2xl mx-auto">{t.about.experience.subtitle}</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative card-hover p-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg shadow-primary-500/30">
                <Lightbulb className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{t.about.experience.cloudTitle}</h3>
              <p className="text-neutral-400 leading-relaxed">
                {t.about.experience.cloudDesc}
              </p>
            </div>
          </div>

          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-br from-accent-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative card-hover p-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-500 to-accent-600 mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg shadow-accent-500/30">
                <TrendingUp className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{t.about.experience.appTitle}</h3>
              <p className="text-neutral-400 leading-relaxed">
                {t.about.experience.appDesc}
              </p>
            </div>
          </div>

          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative card-hover p-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-600 to-accent-600 mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg shadow-primary-500/30">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{t.about.experience.devTitle}</h3>
              <p className="text-neutral-400 leading-relaxed">
                {t.about.experience.devDesc}
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Toewijding Section */}
      <Section background="white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t.about.dedication.title}</h2>
            <p className="text-xl text-neutral-400">{t.about.dedication.subtitle}</p>
          </div>
          
          <div className="space-y-6">
            <div className="card-hover p-8 border-l-4 border-primary-500">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 shadow-lg shadow-primary-500/30">
                    <Heart className="h-7 w-7 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">{t.about.dedication.personalTitle}</h3>
                  <p className="text-neutral-400 leading-relaxed">
                    {t.about.dedication.personalDesc}
                  </p>
                </div>
              </div>
            </div>

            <div className="card-hover p-8 border-l-4 border-accent-500">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-accent-500 to-accent-600 shadow-lg shadow-accent-500/30">
                    <Users className="h-7 w-7 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">{t.about.dedication.customerTitle}</h3>
                  <p className="text-neutral-400 leading-relaxed">
                    {t.about.dedication.customerDesc}
                  </p>
                </div>
              </div>
            </div>

            <div className="card-hover p-8 border-l-4 border-primary-500">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-600 to-accent-600 shadow-lg shadow-primary-500/30">
                    <Lightbulb className="h-7 w-7 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">{t.about.dedication.understandingTitle}</h3>
                  <p className="text-neutral-400 leading-relaxed">
                    {t.about.dedication.understandingDesc}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Resultaatgericht Section */}
      <Section background="gray">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t.about.results.title}</h2>
            <p className="text-xl text-neutral-400">{t.about.results.subtitle}</p>
          </div>
          
          <div className="card-hover p-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="h-6 w-6 text-primary-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-white mb-1">{t.about.results.impactTitle}</h4>
                    <p className="text-neutral-400 text-sm">
                      {t.about.results.impactDesc}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="h-6 w-6 text-primary-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-white mb-1">{t.about.results.efficiencyTitle}</h4>
                    <p className="text-neutral-400 text-sm">
                      {t.about.results.efficiencyDesc}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="h-6 w-6 text-primary-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-white mb-1">{t.about.results.costTitle}</h4>
                    <p className="text-neutral-400 text-sm">
                      {t.about.results.costDesc}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="h-6 w-6 text-primary-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-white mb-1">{t.about.results.strategicTitle}</h4>
                    <p className="text-neutral-400 text-sm">
                      {t.about.results.strategicDesc}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <Section background="white">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary-600 via-primary-500 to-accent-600 p-16 text-center shadow-2xl">
          <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-10"></div>
          
          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              {t.about.cta.title}
            </h2>
            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
              {t.about.cta.subtitle}
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center rounded-xl bg-white px-8 py-4 text-lg font-semibold text-primary-600 shadow-xl transition-all hover:scale-105 hover:shadow-2xl"
            >
              {t.about.cta.button}
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </Section>
    </>
  )
}

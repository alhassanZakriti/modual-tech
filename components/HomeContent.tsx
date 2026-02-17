'use client'

import Link from 'next/link'
import { ArrowRight, Shield, Zap, TrendingUp, HeadphonesIcon, Clock, Award, Users, Sparkles, CheckCircle2 } from 'lucide-react'
import Section from '@/components/Section'
import FeatureCard from '@/components/FeatureCard'
import Expertise from '@/components/Expertise'
import Testimonials from '@/components/Testimonials'
import { useLanguage } from '@/contexts/LanguageContext'

export default function HomeContent() {
  const { t } = useLanguage()

  return (
    <>
      {/* Hero Section - Modern & Impactful */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 mesh-gradient"></div>
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-5"></div>
        
        {/* Floating orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full mix-blend-multiply filter blur-3xl animate-float"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-accent-500/20 rounded-full mix-blend-multiply filter blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-primary-400/20 rounded-full mix-blend-multiply filter blur-3xl animate-float" style={{animationDelay: '4s'}}></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="text-center animate-fade-in-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 mb-8">
              <Sparkles className="w-4 h-4 text-primary-400" />
              <span className="text-sm font-medium text-neutral-300">Jouw betrouwbare IT-partner</span>
            </div>
            
            {/* Main Headline */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
              <span className="block">{t.home.hero.title}</span>
              <span className="block gradient-text mt-2">met vertrouwen</span>
            </h1>
            
            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-neutral-400 mb-10 max-w-3xl mx-auto leading-relaxed">
              {t.home.hero.subtitle}
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/diensten"
                className="group inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-primary-600 to-primary-500 px-8 py-4 text-lg font-semibold text-white shadow-xl shadow-primary-500/30 transition-all hover:shadow-2xl hover:shadow-primary-500/40 hover:scale-105"
              >
                {t.home.hero.cta1}
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-white/10 hover:border-white/20"
              >
                {t.home.hero.cta2}
              </Link>
            </div>
            
            {/* Trust Indicators */}
            <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-neutral-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary-400" />
                <span className="text-sm">24/7 Support</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary-400" />
                <span className="text-sm">99.9% Uptime</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary-400" />
                <span className="text-sm">Enterprise Security</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white/40 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <Section background="gray">
        <Expertise />
      </Section>

      {/* Promise Section - Modern Cards */}
      <Section background="white">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {t.home.promise.title}
          </h2>
          <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
            {t.home.promise.subtitle}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <FeatureCard
            icon={Clock}
            title={t.home.promise.alwaysOnline}
            description={t.home.promise.alwaysOnlineDesc}
          />
          <FeatureCard
            icon={Shield}
            title={t.home.promise.fullService}
            description={t.home.promise.fullServiceDesc}
          />
          <FeatureCard
            icon={TrendingUp}
            title={t.home.promise.scalable}
            description={t.home.promise.scalableDesc}
          />
          <FeatureCard
            icon={HeadphonesIcon}
            title={t.home.promise.personal}
            description={t.home.promise.personalDesc}
          />
        </div>
      </Section>

      {/* Testimonials Section */}
      <Section background="gray">
        <Testimonials />
      </Section>

      {/* Core Values Section - Premium Design */}
      <Section background="white">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {t.home.values.title}
          </h2>
          <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
            {t.home.values.subtitle}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative card-hover text-center p-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg shadow-primary-500/30">
                <Award className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{t.home.values.reliability}</h3>
              <p className="text-neutral-400 leading-relaxed">
                {t.home.values.reliabilityDesc}
              </p>
            </div>
          </div>

          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-br from-accent-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative card-hover text-center p-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-500 to-accent-600 mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg shadow-accent-500/30">
                <Zap className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{t.home.values.innovation}</h3>
              <p className="text-neutral-400 leading-relaxed">
                {t.home.values.innovationDesc}
              </p>
            </div>
          </div>

          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative card-hover text-center p-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-600 to-accent-600 mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg shadow-primary-500/30">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{t.home.values.security}</h3>
              <p className="text-neutral-400 leading-relaxed">
                {t.home.values.securityDesc}
              </p>
            </div>
          </div>

          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-br from-accent-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative card-hover text-center p-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-600 to-primary-600 mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg shadow-accent-500/30">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{t.home.values.partnership}</h3>
              <p className="text-neutral-400 leading-relaxed">
                {t.home.values.partnershipDesc}
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <Section background="gray">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary-600 via-primary-500 to-accent-600 p-12 md:p-16 text-center shadow-2xl">
          {/* Pattern Overlay */}
          <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-10"></div>
          
          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Klaar om te starten?
            </h2>
            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
              Laat ons u helpen met professionele IT-oplossingen die uw bedrijf naar een hoger niveau tillen.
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
                href="/diensten"
                className="inline-flex items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm border-2 border-white/30 px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-white/20"
              >
                Bekijk onze diensten
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}

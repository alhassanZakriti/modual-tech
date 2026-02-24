'use client'

import Link from 'next/link'
import { Mail, Phone, MapPin, ArrowUpRight, Cloud, Code, Headset, BarChart3 } from 'lucide-react'
import Logo from '@/components/Logo'
import { useLanguage } from '@/contexts/LanguageContext'
import { AppConfig } from '@/lib/config'

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const { t } = useLanguage()

  return (
    <footer className="relative bg-neutral-950 border-t border-neutral-800/50">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-900/50 to-neutral-950 pointer-events-none"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Company Info */}
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center space-x-3 group mb-6">
              <Logo width={40} height={40} className="rounded-xl group-hover:scale-110 transition-transform" />
              <span className="text-xl font-bold text-white">Moduel Tech</span>
            </Link>
            <p className="text-neutral-400 text-sm mb-6 leading-relaxed max-w-sm">
              {t.footer.description}
            </p>
            <div className="flex items-center gap-3">
              <a 
                href="#" 
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all"
                aria-label="LinkedIn"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all"
                aria-label="Twitter"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
                </svg>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all"
                aria-label="GitHub"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">{t.footer.quickLinks}</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="group text-neutral-400 hover:text-white transition-colors text-sm flex items-center">
                  <span>{t.nav.home}</span>
                  <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                </Link>
              </li>
              <li>
                <Link href="/diensten" className="group text-neutral-400 hover:text-white transition-colors text-sm flex items-center">
                  <span>{t.nav.services}</span>
                  <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                </Link>
              </li>
              <li>
                <Link href="/over-ons" className="group text-neutral-400 hover:text-white transition-colors text-sm flex items-center">
                  <span>{t.nav.about}</span>
                  <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                </Link>
              </li>
              <li>
                <Link href="/contact" className="group text-neutral-400 hover:text-white transition-colors text-sm flex items-center">
                  <span>{t.nav.contact}</span>
                  <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-white mb-5 uppercase tracking-wider">{t.footer.services}</h3>
            <ul className="space-y-3.5">
              <li className="group flex items-start gap-2 text-neutral-400 hover:text-white transition-colors duration-200 cursor-default">
                <Cloud className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary-400 group-hover:text-primary-300 transition-colors" />
                <span className="text-sm font-medium">{t.footer.servicesItems.progress2Cloud}</span>
              </li>
              <li className="group flex items-start gap-2 text-neutral-400 hover:text-white transition-colors duration-200 cursor-default">
                <Code className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary-400 group-hover:text-primary-300 transition-colors" />
                <span className="text-sm font-medium">{t.footer.servicesItems.development}</span>
              </li>
              <li className="group flex items-start gap-2 text-neutral-400 hover:text-white transition-colors duration-200 cursor-default">
                <Headset className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary-400 group-hover:text-primary-300 transition-colors" />
                <span className="text-sm font-medium">{t.footer.servicesItems.support}</span>
              </li>
              <li className="group flex items-start gap-2 text-neutral-400 hover:text-white transition-colors duration-200 cursor-default">
                <BarChart3 className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary-400 group-hover:text-primary-300 transition-colors" />
                <span className="text-sm font-medium">{t.footer.servicesItems.dataAnalytics}</span>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-white mb-5 uppercase tracking-wider">{t.footer.contact}</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-neutral-400 text-sm group">
                <MapPin className="h-5 w-5 flex-shrink-0 mt-0.5 text-primary-400/80 group-hover:text-primary-400 transition-colors" />
                <span className="leading-relaxed">
                  {AppConfig.contact.address.street}<br />
                  {AppConfig.contact.address.city}
                </span>
              </li>
              <li className="flex items-center gap-3 text-neutral-400 text-sm group">
                <Phone className="h-5 w-5 flex-shrink-0 text-primary-400/80 group-hover:text-primary-400 transition-colors" />
                <a href={`tel:${AppConfig.contact.phone}`} className="hover:text-white transition-colors">
                  {AppConfig.contact.phoneFormatted}
                </a>
              </li>
              <li className="flex items-center gap-3 text-neutral-400 text-sm group">
                <Mail className="h-5 w-5 flex-shrink-0 text-primary-400/80 group-hover:text-primary-400 transition-colors" />
                <a href={`mailto:${AppConfig.contact.email}`} className="hover:text-white transition-colors break-all">
                  {AppConfig.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-neutral-800/50">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-6">
            <p className="text-neutral-500 text-sm">
              © {currentYear} Moduel Tech. {t.footer.rights}
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
              <div className="flex items-center gap-4 text-neutral-400 text-sm">
                <span className="text-neutral-500">KvK:</span>
                <span className="font-medium">{AppConfig.contact.kvk}</span>
              </div>
              <div className="hidden sm:block w-px h-4 bg-neutral-700"></div>
              <div className="flex items-center gap-4 text-neutral-400 text-sm">
                <span className="text-neutral-500">BTW:</span>
                <span className="font-medium">{AppConfig.contact.btw}</span>
              </div>
            </div>
          </div>
          <div className="flex justify-center gap-6">
            <Link href="#" className="text-neutral-500 hover:text-white text-sm transition-colors">
              Privacy
            </Link>
            <Link href="#" className="text-neutral-500 hover:text-white text-sm transition-colors">
              Voorwaarden
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

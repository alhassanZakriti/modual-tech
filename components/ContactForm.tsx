'use client'

import React from 'react'
import { submitContactForm } from '@/app/actions/contact'
import { ContactFormData } from '@/lib/validations'
import { Loader2, Send, CheckCircle2, AlertCircle } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

export default function ContactForm() {
  const { t } = useLanguage()
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [submitStatus, setSubmitStatus] = React.useState<{
    type: 'success' | 'error' | null
    message: string
  }>({ type: null, message: '' })

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus({ type: null, message: '' })

    const formData = new FormData(event.currentTarget)
    const data: ContactFormData = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string || undefined,
      company: formData.get('company') as string || undefined,
      message: formData.get('message') as string,
    }

    try {
      const result = await submitContactForm(data)

      if (result.success) {
        setSubmitStatus({
          type: 'success',
          message: result.message,
        })
        // Reset form
        event.currentTarget.reset()
      } else {
        setSubmitStatus({
          type: 'error',
          message: result.message,
        })
      }
    } catch {
      setSubmitStatus({
        type: 'error',
        message: 'Er is een fout opgetreden. Probeer het later opnieuw.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {submitStatus.type && (
        <div
          className={`rounded-xl p-4 flex items-start gap-3 animate-fade-in-up ${
            submitStatus.type === 'success'
              ? 'bg-green-500/10 border border-green-500/20 text-green-400'
              : 'bg-red-500/10 border border-red-500/20 text-red-400'
          }`}
        >
          {submitStatus.type === 'success' ? (
            <CheckCircle2 className="h-5 w-5 flex-shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
          )}
          <span className="text-sm font-medium">{submitStatus.message}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-neutral-300 mb-2">
            {t.contact.form.name} <span className="text-red-400">{t.contact.form.required}</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            minLength={2}
            maxLength={100}
            className="input"
            placeholder={t.contact.form.namePlaceholder}
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-neutral-300 mb-2">
            {t.contact.form.email} <span className="text-red-400">{t.contact.form.required}</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="input"
            placeholder={t.contact.form.emailPlaceholder}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-neutral-300 mb-2">
            {t.contact.form.phone}
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            className="input"
            placeholder={t.contact.form.phonePlaceholder}
          />
        </div>

        <div>
          <label htmlFor="company" className="block text-sm font-medium text-neutral-300 mb-2">
            {t.contact.form.company}
          </label>
          <input
            type="text"
            id="company"
            name="company"
            maxLength={100}
            className="input"
            placeholder={t.contact.form.companyPlaceholder}
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-neutral-300 mb-2">
          {t.contact.form.message} <span className="text-red-400">{t.contact.form.required}</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={2000}
          rows={6}
          className="input resize-none"
          placeholder={t.contact.form.messagePlaceholder}
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="group relative w-full bg-gradient-to-r from-primary-600 to-primary-500 text-white px-8 py-4 rounded-xl font-semibold shadow-xl shadow-primary-500/30 transition-all hover:shadow-2xl hover:shadow-primary-500/40 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center overflow-hidden"
      >
        <span className="relative z-10 flex items-center">
          {isSubmitting ? (
            <>
              <Loader2 className="animate-spin h-5 w-5 mr-2" />
              {t.contact.form.sending}
            </>
          ) : (
            <>
              {t.contact.form.submit}
              <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </>
          )}
        </span>
        <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
      </button>

      <p className="text-sm text-neutral-500 text-center">
        {t.contact.form.privacy}
      </p>
    </form>
  )
}

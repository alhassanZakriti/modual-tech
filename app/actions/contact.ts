'use server'

import { prisma } from '@/lib/prisma'
import { contactFormSchema, ContactFormData } from '@/lib/validations'
import { revalidatePath } from 'next/cache'

export async function submitContactForm(data: ContactFormData) {
  try {
    // Validate the data
    const validatedData = contactFormSchema.parse(data)

    // Save to database
    const contactMessage = await prisma.contactMessage.create({
      data: {
        name: validatedData.name,
        email: validatedData.email,
        phone: validatedData.phone || null,
        company: validatedData.company || null,
        message: validatedData.message,
      },
    })

    // Revalidate the contact page
    revalidatePath('/contact')

    return {
      success: true,
      message: 'Bedankt voor uw bericht. Wij nemen zo spoedig mogelijk contact met u op.',
      data: contactMessage,
    }
  } catch (error) {
    console.error('Contact form submission error:', error)
    
    if (error instanceof Error) {
      return {
        success: false,
        message: 'Er is een fout opgetreden bij het verzenden van uw bericht. Probeer het later opnieuw.',
        error: error.message,
      }
    }

    return {
      success: false,
      message: 'Er is een onbekende fout opgetreden. Probeer het later opnieuw.',
    }
  }
}

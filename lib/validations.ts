import { z } from 'zod'

export const contactFormSchema = z.object({
  name: z.string().min(2, 'Naam moet minimaal 2 tekens bevatten').max(100, 'Naam mag maximaal 100 tekens bevatten'),
  email: z.string().email('Ongeldig e-mailadres'),
  phone: z.string().optional(),
  company: z.string().optional(),
  message: z.string().min(10, 'Bericht moet minimaal 10 tekens bevatten').max(2000, 'Bericht mag maximaal 2000 tekens bevatten'),
})

export type ContactFormData = z.infer<typeof contactFormSchema>

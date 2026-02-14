export const AppConfig = {
  site: {
    name: 'Moduel Tech',
    description: 'Jouw betrouwbare IT-partner in Nederland',
    url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  },
  contact: {
    email: 'info@modueltech.nl',
    phone: '+31 (0)20 123 4567',
    address: {
      street: 'Adresstraat 123',
      city: '1234 AB Amsterdam',
      country: 'Nederland',
    },
    kvk: '12345678',
  },
  social: {
    // Add social media links here when available
    linkedin: '',
    twitter: '',
    facebook: '',
  },
  features: {
    contactForm: true,
    newsletter: false,
    blog: false,
  },
}

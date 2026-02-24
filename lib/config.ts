export const AppConfig = {
  site: {
    name: 'Moduel Tech',
    description: 'Jouw betrouwbare IT-partner in Nederland',
    url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  },
  contact: {
    email: 'info@modueltech.nl',
    phone: '+31208094569',
    phoneFormatted: '+31 (0)20 809 4569',
    address: {
      street: 'Laaederhoogtweg 25',
      city: '1101 EB Amsterdam',
      country: 'Nederland',
    },
    kvk: '99490595',
    btw: 'NL869012745B01',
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

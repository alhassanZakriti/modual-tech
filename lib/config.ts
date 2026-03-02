export const AppConfig = {
  site: {
    name: 'Moduel Tech',
    description: 'Jouw betrouwbare IT-partner in Nederland',
    url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  },
  contact: {
    email: 'info@modual.tech',
    phone: '+31624570327',
    phoneFormatted: '+31 6 24 57 03 27',
    address: {
      street: 'Laarderhoogtweg 25',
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

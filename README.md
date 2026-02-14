# Moduel Tech - Corporate IT Website

Een professionele, schaalbare, productie-klare corporate IT-website voor Moduel Tech, een Nederlands IT-bedrijf gespecialiseerd in beheerde hosting, cloud-oplossingen, cybersecurity en ontwikkelingsdiensten.

## 🚀 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Icons:** Lucide React
- **Validation:** Zod
- **Deployment Ready:** AWS

## 📋 Features

- ✅ Volledig responsief design
- ✅ SEO geoptimaliseerd met metadata, sitemap en robots.txt
- ✅ Server Actions voor veilige formulierverwerking
- ✅ Prisma ORM met PostgreSQL database
- ✅ TypeScript voor type-veiligheid
- ✅ Tailwind CSS voor moderne styling
- ✅ Production-ready security headers
- ✅ AWS deployment architecture
- ✅ Clean component architecture
- ✅ Zod validation voor formulieren

## 🏗️ Project Structure

```
modual-tech/
├── app/
│   ├── actions/          # Server Actions
│   ├── contact/          # Contact pagina
│   ├── diensten/         # Diensten pagina
│   ├── over-ons/         # Over Ons pagina
│   ├── layout.tsx        # Root layout met metadata
│   ├── page.tsx          # Homepage
│   ├── globals.css       # Global styles
│   ├── sitemap.ts        # SEO sitemap
│   ├── robots.ts         # Robots.txt
│   └── icon.tsx          # Favicon generator
├── components/           # Reusable components
│   ├── Navigation.tsx
│   ├── Footer.tsx
│   ├── ContactForm.tsx
│   ├── FeatureCard.tsx
│   ├── ServiceCard.tsx
│   ├── Section.tsx
│   └── SectionHeader.tsx
├── lib/                  # Utilities
│   ├── prisma.ts         # Prisma client
│   └── validations.ts    # Zod schemas
├── prisma/
│   └── schema.prisma     # Database schema
└── public/               # Static assets
```

## 🛠️ Installation

### Prerequisites

- Node.js 18.0.0 of hoger
- PostgreSQL database
- npm of yarn

### Setup

1. **Clone de repository:**
```bash
cd modual-tech
```

2. **Installeer dependencies:**
```bash
npm install
```

3. **Setup environment variabelen:**
```bash
cp .env.example .env
```

Bewerk `.env` en voeg je database URL toe:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/modueltech?schema=public"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

4. **Setup database:**
```bash
npx prisma generate
npx prisma db push
```

5. **Start development server:**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in je browser.

## 📦 Database Schema

Het project gebruikt Prisma ORM met het volgende schema:

```prisma
model ContactMessage {
  id        String   @id @default(cuid())
  name      String
  email     String
  phone     String?
  company   String?
  message   String   @db.Text
  createdAt DateTime @default(now())
}
```

### Database Commando's

```bash
# Generate Prisma Client
npx prisma generate

# Push schema changes to database
npx prisma db push

# Open Prisma Studio (database GUI)
npx prisma studio

# Create migration
npx prisma migrate dev --name init
```

## 🎨 Tailwind Configuration

Het project gebruikt een custom Tailwind configuratie met:

- **Primary colors:** Blue scale (50-950)
- **Secondary colors:** Slate/Gray scale (50-900)
- **Custom fonts:** Inter font family
- **Responsive breakpoints:** sm, md, lg, xl, 2xl

## 🔒 Security Features

- HTTPS-ready configuratie
- Security headers (HSTS, X-Frame-Options, etc.)
- XSS protection
- CSRF protection via Next.js
- Server-side form validation met Zod
- Environment variable protection
- SQL injection protection via Prisma

## 🌐 SEO Optimization

- Dynamic metadata per pagina
- OpenGraph tags voor social sharing
- Structured data ready
- Sitemap.xml gegenereerd
- Robots.txt geconfigureerd
- Clean URL structure
- Fast page loads (Lighthouse optimized)

## 📱 Pages

1. **Homepage (`/`):**
   - Hero section met CTA
   - Onze Belofte (4 kernpunten)
   - Onze Kernwaarden
   - CTA section

2. **Diensten (`/diensten`):**
   - Managed Hosting
   - Progress2Cloud
   - Applicatie- en Webontwikkeling
   - Support (Eerste en Tweede Lijn)

3. **Over Ons (`/over-ons`):**
   - Company introduction
   - Ervaring
   - Toewijding
   - Resultaatgericht

4. **Contact (`/contact`):**
   - Contactgegevens
   - Contact formulier met server-side validatie
   - KvK-nummer

## 🚀 Production Deployment

### Build voor productie

```bash
npm run build
npm start
```

### Environment Variables voor Productie

```env
DATABASE_URL="postgresql://user:password@production-host:5432/modueltech?schema=public"
NEXT_PUBLIC_APP_URL="https://www.modueltech.nl"
NODE_ENV="production"
```

### AWS Deployment

Het project is AWS-ready. Zie `DEPLOYMENT.md` voor gedetailleerde AWS deployment instructies.

### Docker Deployment

```bash
docker build -t modueltech .
docker run -p 3000:3000 --env-file .env modueltech
```

## 🧪 Development

### Linting

```bash
npm run lint
```

### Type Checking

TypeScript wordt automatisch gecheckt tijdens development en build.

## 📝 Content Updates

### Contact Informatie Aanpassen

Bewerk de placeholders in:
- `components/Footer.tsx`
- `app/contact/page.tsx`

### Services/Diensten Toevoegen

Nieuwe services toevoegen in `app/diensten/page.tsx`.

### Styling Aanpassen

- Colors: `tailwind.config.ts`
- Global styles: `app/globals.css`

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## 📄 License

Copyright © 2026 Moduel Tech. All rights reserved.

## 📞 Support

Voor vragen of support, neem contact op via:
- Email: info@modueltech.nl
- Telefoon: +31 (0)20 123 4567

---

**Built with ❤️ by Moduel Tech Team**

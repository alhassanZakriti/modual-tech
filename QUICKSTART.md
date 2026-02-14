# Moduel Tech - Quick Start Guide

## 🚀 Getting Started (5 minuten)

### 1. Installatie

```bash
# Navigate to project
cd modual-tech

# Install dependencies
npm install

# Copy environment file
cp .env.example .env
```

### 2. Database Setup

**Optie A - Lokale PostgreSQL:**
```bash
# Install PostgreSQL (als nog niet geïnstalleerd)
# macOS: brew install postgresql
# Ubuntu: sudo apt-get install postgresql
# Windows: Download van postgresql.org

# Start PostgreSQL service
# macOS: brew services start postgresql
# Ubuntu: sudo service postgresql start
# Windows: Start via Services

# Maak database
createdb modueltech

# Update DATABASE_URL in .env:
DATABASE_URL="postgresql://username:password@localhost:5432/modueltech?schema=public"
```

**Optie B - Docker PostgreSQL:**
```bash
docker run --name modueltech-postgres \
  -e POSTGRES_PASSWORD=password \
  -e POSTGRES_DB=modueltech \
  -p 5432:5432 \
  -d postgres:15-alpine

# Update DATABASE_URL in .env:
DATABASE_URL="postgresql://postgres:password@localhost:5432/modueltech?schema=public"
```

### 3. Prisma Setup

```bash
# Generate Prisma Client
npx prisma generate

# Push schema to database
npx prisma db push

# (Optional) Open Prisma Studio om database te inspecteren
npx prisma studio
```

### 4. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

## 📁 Project Structure Snel Overzicht

```
modual-tech/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Homepage
│   ├── diensten/          # Services page
│   ├── over-ons/          # About page
│   └── contact/           # Contact page
├── components/            # Reusable components
├── lib/                   # Utilities & config
└── prisma/               # Database schema
```

## 🎨 Customization Snelgids

### Colors wijzigen
[tailwind.config.ts](tailwind.config.ts) - Pas `primary` en `secondary` colors aan

### Contact info updaten
1. [components/Footer.tsx](components/Footer.tsx)
2. [app/contact/page.tsx](app/contact/page.tsx)
3. [lib/config.ts](lib/config.ts)

### Nieuwe pagina toevoegen
```bash
# Maak nieuwe folder in app/
mkdir app/nieuwe-pagina

# Create page.tsx
touch app/nieuwe-pagina/page.tsx
```

### Service toevoegen
Bewerk [app/diensten/page.tsx](app/diensten/page.tsx)

## 🔧 Handige Commands

```bash
# Development
npm run dev              # Start dev server
npm run build           # Build voor productie
npm run start           # Start productie server
npm run lint            # Run linter

# Database
npx prisma studio       # Open database GUI
npx prisma generate     # Generate Prisma Client
npx prisma db push      # Push schema changes
npx prisma migrate dev  # Create migration

# Docker
docker-compose up       # Start app + database
docker-compose down     # Stop containers
```

## 🐛 Troubleshooting

### Database connection error
```bash
# Check if PostgreSQL is running
pg_isready

# Check connection string in .env
echo $DATABASE_URL
```

### Port 3000 already in use
```bash
# Kill process on port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID [PID] /F

# macOS/Linux:
lsof -ti:3000 | xargs kill -9
```

### Prisma Client not generated
```bash
npx prisma generate
```

### Module not found errors
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📚 Documentatie Links

- [README.md](README.md) - Volledige project documentatie
- [DEPLOYMENT.md](DEPLOYMENT.md) - AWS deployment guide
- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

## ✅ Checklist voor Productie

- [ ] Update contact informatie placeholders
- [ ] Setup productie database (AWS RDS)
- [ ] Configureer environment variables
- [ ] Test contact formulier
- [ ] Run `npm run build` zonder errors
- [ ] Test alle pagina's
- [ ] SEO meta tags controleren
- [ ] Performance testen (Lighthouse)
- [ ] SSL certificaat installeren
- [ ] Backup strategie implementeren

## 🆘 Support

Problemen? Check:
1. [GitHub Issues](https://github.com/your-repo/issues)
2. Project documentation
3. Next.js / Prisma community

---

**Happy coding! 🚀**

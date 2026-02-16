# Zander Pollard Co-Hosting Website

Production-ready marketing site for **Zander Pollard Co-Hosting** in Austin, Texas.

Built with **Next.js (App Router) + TypeScript + Tailwind CSS**.

## Features
- Multi-page site: Home, Services, About, Pricing, Contact
- Lead generation CTAs: "Request Co-Host Help" and "Book a Call"
- Contact form with client-side validation and API route success state
- SEO setup: metadata, Open Graph, `sitemap.xml`, and `robots.txt`
- Mobile-first, accessible semantic markup
- Lightweight stack with minimal dependencies

## Run locally
### 1) Install dependencies
```bash
npm install
```

### 2) Start development server
```bash
npm run dev
```
Then open `http://localhost:3000`.

### 3) Run lint
```bash
npm run lint
```

### 4) Build for production
```bash
npm run build
```

### 5) Start production server
```bash
npm run start
```

## Deploy on Vercel
1. Push this repo to GitHub.
2. In Vercel, click **Add New Project** and import the repository.
3. Keep defaults (framework detected as Next.js).
4. Deploy.
5. Add custom domain if needed (e.g., `zandercohost.com`).

## Where to edit content
- Home page copy: `app/page.tsx`
- Services page: `app/services/page.tsx`
- About page: `app/about/page.tsx`
- Pricing tiers: `app/pricing/page.tsx`
- Contact + FAQ: `app/contact/page.tsx`
- Contact form behavior: `app/contact/ContactForm.tsx`
- API route for form submissions: `app/api/contact/route.ts`
- Global metadata + OG setup: `app/layout.tsx`

## Where to edit images/styles
- Placeholder image: `public/austin-hosting-placeholder.svg`
- Tailwind theme colors: `tailwind.config.ts`
- Global styles/focus states: `app/globals.css`

## Form submission notes
The current API route logs submissions server-side (`console.log`) and returns success JSON.
For production capture, connect this route to your preferred CRM/email provider.

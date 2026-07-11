# DQ-ENROLL — Study Abroad Landing Page

A polished, production-ready marketing landing page for **DQ-ENROLL**, a study-abroad
consultancy that helps students secure admission into world-class universities with
personalized guidance from application to visa approval.

Built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4** and
**Framer Motion**. Premium dark + white + gold theme, fully responsive
(mobile → tablet → desktop), with smooth entrance animations and animated counters.

## Features

- Fixed, blurred header with responsive mobile menu and an **Apply Now** CTA
- Hero — _"Study Abroad Without Stress"_ with dual CTAs (Apply Now / Free Consultation)
- Animated stat counters — 500+ Students, 35+ Universities, 12+ Countries, 98% Visa Success
- Sections: Why Choose Us, Services, Study Destinations, Partner Universities,
  Scholarships, Student Success Stories, Testimonials, FAQ (accordion), Contact
- Contact section with WhatsApp / phone / email / office address and a `mailto`-based
  contact form (no backend required)
- SEO: rich metadata + Open Graph / Twitter tags, `sitemap.xml`, `robots.txt`,
  favicon and OG image

## Tech Stack

| Purpose        | Choice                     |
| -------------- | -------------------------- |
| Framework      | Next.js 16 (App Router)    |
| UI library     | React 19                   |
| Styling        | Tailwind CSS v4 (CSS-first `@theme`) |
| Animation      | Framer Motion              |
| Fonts          | Geist Sans / Geist Mono via `next/font` |
| Language       | TypeScript                 |

## Getting Started

Requires **Node.js 18.18+** (Node 20+ recommended).

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Available scripts

```bash
npm run dev     # Start the development server
npm run build   # Production build
npm run start   # Serve the production build
npm run lint    # Run ESLint
```

## Configuration

### Contact details

Edit the exported constants in [`app/lib/content.ts`](app/lib/content.ts) to update
phone, WhatsApp, email, office address, and all section copy in one place.

### Site URL (for SEO / canonical / sitemap)

The canonical URL, sitemap and Open Graph tags default to
`https://dq-enroll.vercel.app`. Override it by setting an environment variable:

```bash
# .env.local (local) or Vercel Project → Settings → Environment Variables
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

### Theme tokens

The dark / white / gold design tokens live in
[`app/globals.css`](app/globals.css) under `:root` and the Tailwind v4 `@theme inline`
block. Adjust `--gold`, `--background`, `--surface`, etc. to re-skin the site.

## Deploy to Vercel

This is a standard Next.js app — no special configuration or `vercel.json` is required.

1. **Push to GitHub** — make sure your changes are committed and pushed to the
   `main` branch.
2. **Import the repo into Vercel**
   - Go to [vercel.com/new](https://vercel.com/new) and sign in with GitHub.
   - Click **Add New… → Project** and select the `nextjs-boilerplate` repository.
3. **Configure the project**
   - Framework Preset: **Next.js** (auto-detected).
   - Build Command: `next build` (default).
   - Output: managed automatically by the Next.js adapter — leave defaults.
   - _(Optional)_ Under **Environment Variables**, add
     `NEXT_PUBLIC_SITE_URL` set to your production domain so canonical/OG/sitemap
     URLs are correct.
4. **Deploy** — click **Deploy**. Vercel installs dependencies, runs the production
   build, and publishes your site.
5. **Production** — pushes to `main` automatically trigger production deployments.
   Pull requests get their own preview URLs. Add a custom domain under
   **Project → Settings → Domains** when ready.

> Tip: verify locally before deploying with `npm run lint && npm run build` — the
> same checks Vercel runs.

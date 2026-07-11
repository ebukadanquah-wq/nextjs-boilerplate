# DQ-ENROLL — AI University Enrollment Platform

DQ-ENROLL is a premium, AI-assisted platform that helps students study abroad —
from discovering universities and scholarships to submitting applications,
uploading documents, and tracking their journey through to visa processing.

Built with **Next.js (App Router) + TypeScript + Tailwind CSS**, **Prisma +
PostgreSQL**, **Auth.js (NextAuth)**, **Framer Motion**, **Resend**,
**Cloudinary**, **Zod**, and **Recharts**.

> Design/branding inspiration: https://dq-enroll.framer.website/

---

## ✨ Features (Phase 1 — built end-to-end)

- **Marketing homepage** — hero, Why Choose Us, services, study destinations,
  partner universities, scholarships, success stories, testimonials, FAQ,
  contact CTA, animated counters (500+ students, 35+ universities, 12+
  countries, 98% visa success).
- **Authentication** — email/password (bcrypt), optional Google OAuth, email
  verification, forgot/reset password (via Resend), role-based access
  (ADMIN / STAFF / STUDENT), route protection via Next.js `proxy.ts`.
- **Student dashboard** — overview, profile, applications (create + timeline),
  university browser (search/filter/favorites), scholarships, document upload,
  notifications, settings.
- **Admin dashboard** — analytics charts (applications by stage, by country,
  monthly growth, revenue), manage students & roles, universities CRUD,
  countries, review/advance applications, verify documents, manage
  scholarships and testimonials.
- **University system** — admin CRUD; student search, filter, and favorites.
- **Application system** — create application, choose university/program,
  upload required documents to Cloudinary, track stages (DRAFT → SUBMITTED →
  UNDER_REVIEW → UNIVERSITY_REVIEW → OFFER_RECEIVED → VISA_PROCESSING →
  COMPLETED).
- **Contact** — WhatsApp / phone / email / address, Google Maps embed, and a
  contact form that emails via Resend.
- **AI chat assistant** — floating widget backed by `/api/chat`. Uses an
  OpenAI-compatible LLM if `AI_API_KEY` is set, otherwise a **scripted FAQ
  fallback** covering admissions, visas, scholarships, requirements, courses,
  deadlines, pricing and contact.
- **SEO** — metadata + Open Graph, `sitemap.xml`, `robots.txt`, JSON-LD
  structured data, web manifest.
- **Security** — bcrypt hashing, Zod validation, in-memory rate limiting on
  sensitive routes, role checks in APIs and route proxy, email-enumeration-safe
  password reset, signed Cloudinary uploads (secret never exposed).

## 🧭 Roadmap (Phase 2 — scaffolded with TODOs)

These have routes/pages/models and clear `TODO` markers, ready to be completed:

- Scholarship applications + deadline reminders
- Appointment booking with Zoom/Google Meet (interim: consultation request form)
- Blog with SEO categories (models + listing/detail pages)
- SMS notifications
- Stripe payments + receipts + history (behind `NEXT_PUBLIC_ENABLE_PAYMENTS`)
- Advanced analytics
- PWA (manifest present; add service worker + offline caching)
- i18n language support
- PDF generation & export reports
- Admin audit logs (model + write hooks present)

---

## 🚀 Getting started

### Prerequisites

- Node.js 20+
- PostgreSQL 14+ (or use the provided Docker Compose)

### 1. Install

```bash
npm install
```

### 2. Environment

Copy the example env and fill in values:

```bash
cp .env.example .env
```

At minimum set `DATABASE_URL` and `NEXTAUTH_SECRET` (generate one with
`openssl rand -base64 32`). All variables are documented in
[`.env.example`](./.env.example). Email (Resend), Google OAuth, Cloudinary,
Stripe, and the AI key are all optional — the app degrades gracefully:

- No `RESEND_API_KEY` → emails are logged to the console (dev links are shown).
- No Cloudinary → document uploads accept a pasted URL instead.
- No `AI_API_KEY` → the chat assistant uses the scripted FAQ fallback.
- No Google keys → the Google sign-in button is hidden.

### 3. Database + seed

```bash
npm run db:migrate      # apply migrations (dev)
npm run db:seed         # seed sample data
```

Or, for a quick prototype without migrations: `npm run db:push`.

### 4. Run

```bash
npm run dev
```

App runs at http://localhost:3000.

### Sample logins (from the seed)

| Role    | Email                   | Password      |
| ------- | ----------------------- | ------------- |
| Admin   | `admin@dq-enroll.com`   | `Admin@1234`  |
| Student | `student@dq-enroll.com` | `Student@1234`|

> Change these before deploying to any public environment.

---

## 🐳 Docker

Bring up Postgres, run migrations + seed, and start the app:

```bash
docker compose up --build
```

- `db` — PostgreSQL 16
- `migrate` — one-off: `prisma migrate deploy` + seed
- `app` — Next.js standalone server on port 3000

---

## 🧪 Testing

```bash
npm run test        # run Vitest once
npm run test:watch  # watch mode
```

Example unit tests live in [`tests/`](./tests) (utils, Zod validation, and the
chat FAQ fallback).

## 🔍 Scripts

| Script               | Purpose                            |
| -------------------- | ---------------------------------- |
| `npm run dev`        | Start dev server                   |
| `npm run build`      | `prisma generate` + production build |
| `npm run start`      | Start production server            |
| `npm run lint`       | ESLint                             |
| `npm run typecheck`  | `tsc --noEmit`                     |
| `npm run test`       | Vitest                             |
| `npm run db:migrate` | Prisma migrate (dev)               |
| `npm run db:push`    | Push schema without migrations     |
| `npm run db:seed`    | Seed sample data                   |
| `npm run db:studio`  | Prisma Studio                      |

---

## 📚 API overview

All routes live under `app/api`. Sensitive routes are rate-limited and validated
with Zod; role checks use the session.

| Route                          | Methods            | Notes                          |
| ------------------------------ | ------------------ | ------------------------------ |
| `/api/auth/register`           | POST               | Register + verification email  |
| `/api/auth/verify`             | GET                | Verify email token             |
| `/api/auth/forgot-password`    | POST               | Enumeration-safe reset request |
| `/api/auth/reset-password`     | POST               | Reset with token               |
| `/api/auth/[...nextauth]`      | GET/POST           | Auth.js handlers               |
| `/api/profile`                 | GET/PUT            | Student profile                |
| `/api/universities`            | GET/POST           | Search/filter; create (staff)  |
| `/api/universities/[id]`       | GET/PATCH/DELETE   | Detail; edit/delete (staff)    |
| `/api/applications`            | GET/POST           | List/create (own)              |
| `/api/applications/[id]`       | PATCH/DELETE       | Advance stage / delete         |
| `/api/documents`               | GET/POST           | List/create (own)              |
| `/api/documents/[id]`          | PATCH/DELETE       | Review (staff) / delete        |
| `/api/upload`                  | POST               | Cloudinary signed params       |
| `/api/favorites`               | POST               | Toggle favorite                |
| `/api/notifications`           | GET/PATCH          | List / mark read               |
| `/api/countries`               | GET/POST           | List; create (staff)           |
| `/api/scholarships`            | GET/POST           | List; create (staff)           |
| `/api/scholarships/[id]`       | DELETE             | Delete (staff)                 |
| `/api/testimonials`            | GET/POST           | List; create (staff)           |
| `/api/testimonials/[id]`       | DELETE             | Delete (staff)                 |
| `/api/admin/students/[id]`     | PATCH              | Change role (admin)            |
| `/api/contact`                 | POST               | Contact form → email           |
| `/api/chat`                    | POST               | AI chat (LLM or FAQ fallback)  |

---

## ▲ Deploying to Vercel

1. Push this repo to GitHub and import it in Vercel.
2. Add a PostgreSQL database (Vercel Postgres, Neon, Supabase, etc.) and set
   `DATABASE_URL`.
3. Set `NEXTAUTH_SECRET`, `NEXTAUTH_URL` (your production URL), and
   `NEXT_PUBLIC_APP_URL`. Add any optional keys (Resend, Google, Cloudinary,
   Stripe, AI).
4. The build runs `prisma generate` automatically. Apply the schema with
   `prisma migrate deploy` (e.g. as a deploy step) and seed if desired.

> Note: this project uses **Next.js 16** conventions — route protection uses
> `proxy.ts` (not `middleware.ts`), route params are async
> (`const { id } = await params`), and images use `remotePatterns`.

---

## 🗂️ Tech & structure

```
app/
  (marketing)/        # public site: home, universities, scholarships, blog, contact, appointments
  (auth)/             # login, register, forgot/reset/verify
  dashboard/          # student area
  admin/              # admin/staff area
  api/                # route handlers
components/            # ui, layout, marketing, dashboard, admin, chat
lib/                   # prisma, auth, validations, email, cloudinary, faq, utils, constants
prisma/                # schema, migrations, seed
tests/                 # Vitest examples
```

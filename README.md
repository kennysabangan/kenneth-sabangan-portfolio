# Kenneth Sabangan: Developer Portfolio

> Kenneth Sabangan, Full-Stack & AI Developer and founder of ScaleSolving LLC: custom-coded AI agents, chatbots, websites and production-ready SaaS MVPs, or AI integrated into your existing app.

**Live site (planned):** https://kenneth-sabangan.vercel.app

![Desktop screenshot of the portfolio](docs/screenshot-desktop.jpg)

<p align="center">
  <img src="docs/screenshot-mobile.jpg" alt="Mobile screenshot of the portfolio at 375px" width="300" />
</p>

## Features

- **Hero**: "Kenneth Sabangan, Full-Stack & AI Developer" with photo, "6+ years coding" and clear hire / demo CTAs
- **Services**:
  - AI agents, chatbots & workflow automation (custom code + APIs)
  - Custom websites, landing pages & booking funnels
  - SaaS MVPs, dashboards & admin apps
  - Fixes, integrations & taking prototypes to production
- **Featured demos** as cards with a screenshot slot, one-line pitch, and Live demo + Code buttons:
  - AI Customer Support Chatbot (website + WhatsApp, booking, human handoff)
  - AI Lead-Qualification Agent (CRM, email, calendar, Slack, human review)
  - Landing Page & Booking Funnel
  - SaaS MVP Dashboard (Next.js + Supabase, auth, billing, AI insights)
  - Website Clone & Redesign
- **Tech stack**: Next.js, React, TypeScript, Supabase, Node, Vercel, Claude API, OpenAI API, MCP, Stripe, REST APIs/webhooks
- **Process** (discovery → build → launch → support), **hire me** (Fiverr, Upwork, LinkedIn) and **contact**
- All content in one file: [`config/site.ts`](config/site.ts) (demos, services, links, stack, photo URL, Upwork URL)
- SEO: title/description, canonical URL, Open Graph + Twitter cards, generated OG image, `robots.txt`, `sitemap.xml`, JSON-LD Person schema
- Light mode only, responsive with no horizontal scrolling (checked at 375, 390, 768 and 1440px; screenshots at 1440px desktop and 375px mobile)
- Licensed Unsplash photos stored locally in `public/images`
- No environment variables required

## Upwork-style use cases

Typical jobs this portfolio is built to win:

- "Add an AI chatbot to our website and WhatsApp that books appointments and hands off to staff"
- "Integrate AI into our existing app (Claude or OpenAI API) to summarize, classify or draft replies"
- "Build an AI agent that qualifies leads, updates our CRM, books calls and alerts us in Slack"
- "Custom-coded landing page and booking funnel to replace our slow template site"
- "SaaS MVP in Next.js + Supabase with auth, Stripe billing and an admin dashboard"
- "Fix our Lovable/Bolt/no-code prototype and make it production-ready"
- "Connect Stripe, a CRM, a calendar and webhooks so our tools stop needing manual copy-paste"

## Tech stack (this site)

- [Next.js 16](https://nextjs.org) (App Router) + React 19
- TypeScript
- Tailwind CSS v4
- `next/image`, `next/font`, `next/og`
- Deploys to Vercel with zero configuration

## Local setup

Requires Node.js 20.9 or newer.

```bash
git clone https://github.com/kennysabangan/kenneth-sabangan-portfolio.git
cd kenneth-sabangan-portfolio
npm install
npm run dev
```

Open http://localhost:3000.

Production build:

```bash
npm run build && npm start
```

## Editing content

Everything lives in [`config/site.ts`](config/site.ts):

- `PROFILE_PHOTO_URL`: the hero photo (currently `https://github.com/kennysabangan.png`). To use a local file, drop it in `public/images/` and set e.g. `"/images/kenneth.jpg"`.
- `UPWORK_URL`: empty for now. The Upwork card in "Hire me" shows up as soon as you fill it in.
- `demos`: name, pitch, planned live URL, repo name and screenshot image for each demo. Replace the placeholder photos with real screenshots in `public/images/` when the demos are live.

## Deploy

Import the repo in Vercel and deploy. No environment variables are needed. If the domain changes, update `site.url` in `config/site.ts` so canonical and Open Graph URLs stay correct.

## Credits

Photos from [Unsplash](https://unsplash.com) under the Unsplash License. All demo businesses and data are fictional.

---

Built by [Kenneth Sabangan](https://github.com/kennysabangan).

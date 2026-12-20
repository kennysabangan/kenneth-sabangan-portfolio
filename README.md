# Kenneth Sabangan: Full-Stack & AI Developer

> A refined, animated, light-mode developer portfolio showing real shipped products plus live demo builds: custom-coded AI agents, chatbots, SaaS products and websites by Kenneth Sabangan, founder of ScaleSolving LLC.

**Live site (planned):** https://kenneth-sabangan.vercel.app

![Desktop screenshot of the portfolio at 1280px](docs/screenshot-desktop.jpg)

<p align="center">
  <img src="docs/screenshot-mobile.jpg" alt="Mobile screenshot of the portfolio at 390px" width="300" />
</p>

## Features

- **Warm-paper editorial design**: light mode only, paper background (`#fbfaf7`), warm-stone case-study cards, deep-ochre accent. Newsreader for headings, Inter for body, JetBrains Mono for eyebrows, nav and chips
- **Compact real photo** in the header and contact card; every other visual is a real project screenshot. No 3D, illustrations or animation gimmicks
- **Split case-study cards**: category pill, title, live status line, problem → build → outcome description, tech chips, and a framed screenshot
- Real products (OneTapRent, ReduceTax, Shelf & Shed, SwitchTo8) and Orbitra SaaS Dashboard are private builds: they link to the live site only. Public demo builds also get a "View code" link
- Services, stack and a side-projects list (linked only where the repo or site is public), plus a contact card with email, Upwork, Fiverr, GitHub and LinkedIn
- All content in one file: [`config/site.ts`](config/site.ts)
- SEO: metadata, canonical URL, Open Graph + Twitter cards, generated OG image, `robots.txt`, `sitemap.xml`, JSON-LD Person schema
- Light mode only. Respects `prefers-reduced-motion`. No horizontal scrolling (checked at 390 and 1280px)
- No environment variables required

## Upwork-style use cases

Typical jobs this portfolio is built to win:

- "Add an AI chatbot to our website and WhatsApp that books appointments and hands off to staff"
- "Integrate AI into our existing app (Claude or OpenAI API) to summarize, classify or draft replies"
- "Build an AI agent that qualifies leads, updates our CRM, books calls and alerts us in Slack"
- "Custom-coded landing page and booking funnel to replace our slow template site"
- "SaaS MVP in Next.js + Supabase with auth, Stripe billing and an admin dashboard"
- "Fix our no-code or AI-generated prototype and make it production-ready"
- "Connect Stripe, a CRM, a calendar and webhooks so our tools stop needing manual copy-paste"

## Tech stack (this site)

- [Next.js 16](https://nextjs.org) (App Router) + React 19 + TypeScript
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

- `projects`: featured projects (name, pitch, live URL, `repo` only if public, screenshot in `public/projects/`, tags)
- `archive`: the side-projects list
- `PROFILE_PHOTO_URL`: the hero photo (self-hosted at `public/kenneth-sabangan.jpg`)
- `UPWORK_URL`: your Upwork profile link, shown in Contact and the JSON-LD. Set it to "" to hide it
- `services`, `techStack`, `processSteps`, `stats`

To refresh a project screenshot, capture the live site at 1440×900 and save it as a WebP in `public/projects/`.

## Deploy

Import the repo in Vercel and deploy. No environment variables are needed. If the domain changes, update `site.url` in `config/site.ts`.

---

Built by [Kenneth Sabangan](https://github.com/kennysabangan).

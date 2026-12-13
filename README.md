# Kenneth Sabangan: Full-Stack & AI Developer

> A maximalist, 3D, animated developer portfolio showing real shipped products plus live demo builds: custom-coded AI agents, chatbots, SaaS products and websites by Kenneth Sabangan, founder of ScaleSolving LLC.

**Live site (planned):** https://kenneth-sabangan.vercel.app

![Desktop screenshot of the portfolio at 1440px](docs/screenshot-desktop.jpg)

<p align="center">
  <img src="docs/screenshot-mobile.jpg" alt="Mobile screenshot of the portfolio at 375px" width="300" />
</p>

## Features

- **Interactive 3D hero** (Three.js / React Three Fiber): a glossy distorting blob, orbiting torus knot and ring, floating glass shapes and sparkles that tilt toward the pointer
- **Animations everywhere** (Motion): letter-by-letter name reveal, blur-in sections, count-up stats, typing terminal, 3D tilt cards with glare, magnetic buttons, custom cursor, scroll progress bar, text scramble on nav links, dual skewed marquees, hover-fill service rows
- **Real products**, marked with a "real product" badge: OneTapRent, ReduceTax, Shelf & Shed and SwitchTo8
- **Demo builds**, in their own section and marked "demo · sample data": Orbitra SaaS MVP, AI Lead-Qualification Agent, AI Support Chatbot, Solar Booking Funnel and Website Clone & Redesign. The businesses and data are fictional, but the apps run live
- Every card has a screenshot captured from its live URL, plus Live and Code links
- **Side-quest archive** styled as a terminal listing of more public repos (trading bots, video automation, games, AI coursework)
- **Rotating 3D tech-stack globe** you can steer with the mouse
- Services, process and contact sections, with Fiverr, LinkedIn and GitHub links and a copy-email button
- All content in one file: [`config/site.ts`](config/site.ts)
- SEO: metadata, canonical URL, Open Graph + Twitter cards, generated OG image, `robots.txt`, `sitemap.xml`, JSON-LD Person schema
- Light mode only. Respects `prefers-reduced-motion`. No horizontal scrolling (checked at 375, 390, 768 and 1440px)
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
- [three.js](https://threejs.org), [@react-three/fiber](https://r3f.docs.pmnd.rs), [@react-three/drei](https://drei.docs.pmnd.rs)
- [Motion](https://motion.dev) for animation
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

- `projects`: featured projects (name, pitch, live URL, repo, screenshot in `public/projects/`, tags, accent color)
- `archive`: the terminal-style list of extra repos
- `PROFILE_PHOTO_URL`: the hero photo (currently `https://github.com/kennysabangan.png`)
- `UPWORK_URL`: your Upwork profile link, shown in Contact and the JSON-LD. Set it to "" to hide it
- `services`, `techStack`, `processSteps`, `stats`

To refresh a project screenshot, capture the live site at 1440×900 and save it as a WebP in `public/projects/`.

## Deploy

Import the repo in Vercel and deploy. No environment variables are needed. If the domain changes, update `site.url` in `config/site.ts`.

---

Built by [Kenneth Sabangan](https://github.com/kennysabangan).

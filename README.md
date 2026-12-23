# Kenneth Sabangan: Full-Stack & AI Developer

The portfolio of Kenneth Sabangan, founder of ScaleSolving LLC: 4 shipped products and 10 live demos across AI agents, SaaS, internal tools and booking websites.

**Live site:** https://kenneth-sabangan.vercel.app

![Desktop screenshot of the portfolio at 1280px](docs/screenshot-desktop.jpg)

<p align="center">
  <img src="docs/screenshot-mobile.jpg" alt="Mobile screenshot of the portfolio at 390px" width="300" />
</p>

## What is in it

| Route | Purpose |
| --- | --- |
| `/` | Hero, filterable work grid, services, stack, side projects and contact |
| `/work/[slug]` | 14 statically generated case studies: problem, solution, capabilities, architecture and links |
| 404 | Recovery to the home page or the work grid |

- **Project inquiry**: a sheet that opens from the header, hero, case studies and contact section. It validates four fields, then prepares an email draft and a copyable brief. There is no backend, and the page says that nothing has been sent.
- **Design**: light mode only, white canvas, Inter, one blue accent, hairline borders. Every visual is a real photo or screenshot.
- **Private code**: only public repositories get a Code link. `PublicRepo` in `config/site.ts` makes any other repository a type error.
- **SEO**: metadata and Open Graph per page, sitemap with every case study, `robots.txt` and JSON-LD.

Every route and state is mapped, with screenshots and audit notes, in [docs/SCREEN_MAP.md](docs/SCREEN_MAP.md).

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

- [Next.js 16](https://nextjs.org) (App Router), React 19 and TypeScript
- Tailwind CSS v4, `framer-motion` and `lucide-react`
- Deploys to Vercel with no environment variables

## Local setup

Requires Node.js 20.9 or newer.

```bash
git clone https://github.com/kennysabangan/kenneth-sabangan-portfolio.git
cd kenneth-sabangan-portfolio
npm install
npm run dev
```

Production build:

```bash
npm run build && npm start
```

## Editing content

Everything lives in [`config/site.ts`](config/site.ts): `projects` (cards and case studies), `archive` (side projects), `services`, `techStack`, `proofPoints` and contact links.

To refresh a project screenshot, capture the live site at 1280×800 and save it as a WebP in `public/projects/`. If the domain changes, update `site.url`.

Design and audit rules for contributors are in [`.claude/skills/`](.claude/skills/).

---

Built by [Kenneth Sabangan](https://github.com/kennysabangan).

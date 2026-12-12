# Kenneth Sabangan: Developer Portfolio

> AI automation and web developer, founder of ScaleSolving LLC: chatbots, workflow automations, websites and SaaS dashboards that save businesses time.

**Live site (planned):** https://kenneth-sabangan.vercel.app

![Desktop screenshot of the portfolio](docs/screenshot-desktop.jpg)

<p align="center">
  <img src="docs/screenshot-mobile.jpg" alt="Mobile screenshot of the portfolio at 390px" width="300" />
</p>

## Features

- **Hero** with photo, name, role, "6+ years coding" and clear hire / demo CTAs
- **Services**: AI automation & chatbots, websites & funnels, SaaS dashboards
- **Featured demos** as cards with a screenshot slot, one-line pitch, and Live demo + Code buttons
- **Tech stack**, **process** (discovery → build → launch → support), **hire me** (Fiverr, Upwork, LinkedIn) and **contact**
- All content in one file: [`config/site.ts`](config/site.ts) (demos, services, links, stack, photo URL, Upwork URL)
- SEO: title/description, canonical URL, Open Graph + Twitter cards, generated OG image, `robots.txt`, `sitemap.xml`, JSON-LD Person schema
- Light mode only, responsive with no horizontal scrolling (checked at 375, 390, 768 and 1440px)
- Licensed Unsplash photos stored locally in `public/images`
- No environment variables required

## Tech stack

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

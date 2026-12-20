/**
 * Single source of truth for the portfolio's content.
 * Edit this file to change links, projects, services, stack and copy.
 */

// Kenneth's real photo, self-hosted in /public. Swap the file to change it.
export const PROFILE_PHOTO_URL = "/kenneth-sabangan.jpg";

// Upwork profile. Set to "" to hide the Upwork link.
export const UPWORK_URL = "https://www.upwork.com/freelancers/kennethsabangan";

export const GITHUB_USER = "kennysabangan";

export const site = {
  name: "Kenneth Sabangan",
  role: "Full-Stack & AI Developer",
  company: "ScaleSolving LLC",
  roleLine: "Full-Stack & AI Developer, Founder of ScaleSolving LLC",
  codingSince: 2020,
  yearsCoding: "6+ years coding",
  url: "https://kenneth-sabangan.vercel.app",
  email: "hello@scalesolving.com",
  description:
    "Kenneth Sabangan is a full-stack & AI developer and founder of ScaleSolving LLC. He ships custom-coded AI agents, chatbots, SaaS products and websites with Next.js, TypeScript and Supabase, and integrates AI into existing apps.",
  links: {
    github: `https://github.com/${GITHUB_USER}`,
    fiverr: "https://www.fiverr.com/ksabanga",
    upwork: UPWORK_URL,
    linkedin: "https://www.linkedin.com/in/ksabangan",
  },
} as const;

export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
] as const;

export type Project = {
  name: string;
  kind: string;
  pitch: string;
  /** Live URL without protocol. */
  live: string;
  /** Stable key for the card. */
  slug: string;
  /** Public GitHub repository under GITHUB_USER. Leave unset for private repos (they 404 for visitors). */
  repo?: string;
  /** Real screenshot of the live site in /public/projects. */
  image: string;
  tags: string[];
  /** Portfolio demo with fictional businesses and sample data (not a real product). */
  demo?: boolean;
  /** Uppercase category pill, e.g. "AI AGENT · LIVE DEMO". */
  category: string;
  /** Primary CTA label. */
  cta: "Live demo" | "Visit site";
};

/**
 * Real products first, then demo builds (fictional businesses, sample data).
 * Screenshots were captured from the live URLs.
 */
export const projects: Project[] = [
  {
    name: "OneTapRent",
    kind: "SaaS product",
    pitch:
      "Small landlords juggle rent, repairs, leases and tenant messages across spreadsheets and texts. I built one app that handles all of it, plus a Claude connector so a landlord can run the business from a chat. It is a live product, and the codebase is private.",
    live: "onetaprent.vercel.app",
    slug: "onetaprent",
    category: "SAAS PRODUCT · PRIVATE BUILD",
    cta: "Visit site",
    image: "/projects/onetaprent.webp",
    tags: ["Next.js", "Supabase", "MCP", "Claude"],
  },
  {
    name: "ReduceTax",
    kind: "SaaS product",
    pitch:
      "Tax advisors were spending hours turning client data into proposals. ReduceTax takes that data and produces a client-ready tax-strategy proposal in minutes. Built in Next.js and TypeScript as a live, private product.",
    live: "reducetax.vercel.app",
    slug: "reducetax",
    category: "SAAS PRODUCT · PRIVATE BUILD",
    cta: "Visit site",
    image: "/projects/reducetax.webp",
    tags: ["Next.js", "TypeScript", "Proposals"],
  },
  {
    name: "Shelf & Shed",
    kind: "Mobile + web app",
    pitch:
      "An inventory app that answers “do I have it?” for the home, garage, truck and job site. It works offline, shares with the whole household and finds items with natural-language search.",
    live: "shelfandshed.vercel.app",
    slug: "shelfandshed",
    category: "MOBILE + WEB APP · PRIVATE BUILD",
    cta: "Visit site",
    image: "/projects/shelfandshed.webp",
    tags: ["iOS app", "Offline-first", "Natural-language search"],
  },
  {
    name: "SwitchTo8",
    kind: "Product site + tools",
    pitch:
      "Landlords switching rentals to Section 8 had no single, practical guide. SwitchTo8 pairs a step-by-step guide with a toolkit and a rent-check calculator, built from real landlord experience.",
    live: "switchto8.vercel.app",
    slug: "section8",
    category: "PRODUCT SITE + TOOLS · PRIVATE BUILD",
    cta: "Visit site",
    image: "/projects/switchto8.webp",
    tags: ["JavaScript", "Funnels", "Calculator"],
  },
  {
    name: "Orbitra SaaS Dashboard",
    kind: "SaaS MVP",
    pitch:
      "A production-ready SaaS starter on Next.js and Supabase: auth, roles, Stripe billing and plain-English AI insights on revenue data. It is the base I use to get an MVP live in weeks, not months.",
    live: "kenneth-saas-dashboard.vercel.app",
    slug: "saas-analytics-dashboard",
    category: "SAAS MVP · PRIVATE BUILD",
    cta: "Live demo",
    image: "/projects/kenneth-saas-dashboard.webp",
    tags: ["Supabase", "Stripe", "AI insights"],
    demo: true,
  },
  {
    name: "AI Lead-Qualification Agent",
    kind: "AI agent",
    pitch:
      "Sales teams lose hot leads while qualifying by hand. This LLM agent uses tool calling to score each lead, update the CRM, draft the email, book a calendar slot and ping Slack, with a human review step before anything goes out.",
    live: "kenneth-ai-workflow.vercel.app",
    slug: "ai-workflow-automation",
    category: "AI AGENT · LIVE DEMO",
    cta: "Live demo",
    repo: "ai-workflow-automation",
    image: "/projects/kenneth-ai-workflow.webp",
    tags: ["Tool calling", "CRM", "Slack"],
    demo: true,
  },
  {
    name: "AI Support Chatbot",
    kind: "AI chatbot",
    pitch:
      "A website and WhatsApp assistant for a fictional HVAC company. It answers from a knowledge base, books jobs and hands off to a human when it should, so the phone stops ringing for the same ten questions.",
    live: "kenneth-ai-chatbot.vercel.app",
    slug: "ai-customer-support-chatbot",
    category: "AI CHATBOT · LIVE DEMO",
    cta: "Live demo",
    repo: "ai-customer-support-chatbot",
    image: "/projects/kenneth-ai-chatbot.webp",
    tags: ["Claude", "OpenAI", "WhatsApp"],
    demo: true,
  },
  {
    name: "Solar Booking Funnel",
    kind: "Landing page + funnel",
    pitch:
      "A conversion-focused landing page for a fictional solar installer, with a savings quiz that qualifies visitors and drops them straight into a booking flow.",
    live: "kenneth-funnel-demo.vercel.app",
    slug: "landing-page-funnel-build",
    category: "LANDING PAGE & FUNNEL",
    cta: "Live demo",
    repo: "landing-page-funnel-build",
    image: "/projects/kenneth-funnel-demo.webp",
    tags: ["Next.js", "Tailwind", "Quiz"],
    demo: true,
  },
  {
    name: "Website Clone & Redesign",
    kind: "Custom-coded sites",
    pitch:
      "Dated small-business sites rebuilt as pixel-faithful clones or modern redesigns in fast, SEO-ready Next.js, so the business keeps its content and gets a site that loads instantly.",
    live: "kenneth-website-redesign.vercel.app",
    slug: "website-clone-redesign",
    category: "WEBSITE REDESIGN · LIVE DEMO",
    cta: "Live demo",
    repo: "website-clone-redesign",
    image: "/projects/kenneth-website-redesign.webp",
    tags: ["Next.js", "SEO", "Redesign"],
    demo: true,
  },
];

/**
 * More side projects, shown as a `git log` style list.
 * `repo` is set only for public repos; `live` only for public sites that load.
 * Rows with neither are shown as private builds without a link.
 */
export const archive: { name: string; note: string; lang: string; year: number; repo?: string; live?: string }[] = [
  { name: "Bar-Boss", note: "MERN inventory-control system for bar owners to track stock and costs", lang: "JavaScript", year: 2022, repo: "Bar-Boss" },
  { name: "polymarket-bot", note: "Paper-trading bot with a real-time engine and dashboard", lang: "TypeScript", year: 2026 },
  { name: "faceless-youtube", note: "Daily market-brief automation + Remotion video rendering pipeline", lang: "TypeScript", year: 2026 },
  { name: "etsy-pod-store", note: "Automated Etsy print-on-demand store with a React dashboard", lang: "JavaScript", year: 2026 },
  { name: "polymarket-kalshi-arb", note: "Prediction-market price comparison across Polymarket and Kalshi", lang: "Python", year: 2026 },
  { name: "ai-accountability", note: "Atlas: an AI accountability partner for entrepreneurs", lang: "TypeScript", year: 2026 },
  { name: "RhythmPass", note: "Discovery platform for dancers: socials, classes and festivals by city", lang: "TypeScript", year: 2026 },
  { name: "tictactoe", note: "Tic-tac-toe with an unbeatable Minimax AI (Vite + React + TS)", lang: "TypeScript", year: 2023, live: "kennysabangan.github.io/tictactoe/" },
  { name: "wordle", note: "Wordle rebuilt from scratch in Vue", lang: "Vue", year: 2023, live: "kennysabangan.github.io/wordle/" },
  { name: "sorting-visualizer", note: "Animated sorting-algorithm visualizer", lang: "TypeScript", year: 2024 },
  { name: "discord-clone", note: "Real-time chat app modeled on Discord", lang: "TypeScript", year: 2023 },
  { name: "CS50-AI", note: "Harvard CS50 AI projects: search, minimax, ML and NLP in Python", lang: "Python", year: 2023 },
];

export const services = [
  {
    title: "AI agents, chatbots & workflow automation",
    sub: "custom code + APIs",
    body: "Agents with tool calling, website + WhatsApp chatbots, CRM/email/calendar/Slack workflows, MCP servers. Or AI integrated into your existing app.",
  },
  {
    title: "Custom websites, landing pages & booking funnels",
    sub: "custom-coded, not templates",
    body: "Fast Next.js sites, quizzes and booking flows built to convert, with analytics, SEO and forms wired up.",
  },
  {
    title: "SaaS MVPs, dashboards & admin apps",
    sub: "production-ready from day one",
    body: "Next.js + Supabase with auth, roles, Stripe billing, admin panels, charts and AI features your users will actually use.",
  },
  {
    title: "Fixes, integrations & prototypes to production",
    sub: "rescue + harden",
    body: "Take a no-code or AI-generated prototype and make it stable, secure and deployable. Stripe, CRM, calendar and webhook integrations.",
  },
] as const;

export const techStack = [
  "Next.js",
  "React",
  "TypeScript",
  "Supabase",
  "Node",
  "Vercel",
  "Claude API",
  "OpenAI API",
  "MCP",
  "Stripe",
  "REST APIs",
  "Webhooks",
  "Tailwind",
  "PostgreSQL",
  "Python",
] as const;

/** This site's own source (public). */
export const SOURCE_REPO = "kenneth-sabangan-portfolio";

export const githubRepoUrl = (repo: string) => `https://github.com/${GITHUB_USER}/${repo}`;

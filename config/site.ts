/**
 * Single source of truth for the portfolio's content.
 * Edit this file to change links, projects, services, stack and copy.
 */

// Kenneth's real photo, self-hosted in /public. Swap the file to change it.
export const PROFILE_PHOTO_URL = "/kenneth-sabangan.jpg";

// Upwork profile. Set to "" to hide the Upwork link.
export const UPWORK_URL = "https://www.upwork.com/freelancers/~01c28e303589283248";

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
  { label: "work", href: "#work" },
  { label: "services", href: "#services" },
  { label: "stack", href: "#stack" },
  { label: "process", href: "#process" },
  { label: "contact", href: "#contact" },
] as const;

export const stats = [
  { value: 150, suffix: "+", label: "public repos on GitHub" },
  { value: 6, suffix: "+", label: "years writing code" },
  { value: 4, suffix: "", label: "real products shipped" },
  { value: 5, suffix: "", label: "live demo builds to try" },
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
  accent: "blue" | "lime" | "pink" | "orange" | "violet";
  /** Portfolio demo with fictional businesses and sample data (not a real product). */
  demo?: boolean;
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
      "Rent, repairs, leases and tenants for small landlords in one place, with a Claude connector that lets landlords run the business from a chat.",
    live: "onetaprent.vercel.app",
    slug: "onetaprent",
    image: "/projects/onetaprent.webp",
    tags: ["Next.js", "Supabase", "MCP", "Claude"],
    accent: "blue",
  },
  {
    name: "ReduceTax",
    kind: "SaaS product",
    pitch:
      "Tax-strategy platform for advisors that turns client data into client-ready tax proposals in minutes instead of hours.",
    live: "reducetax.vercel.app",
    slug: "reducetax",
    image: "/projects/reducetax.webp",
    tags: ["Next.js", "TypeScript", "Proposals"],
    accent: "lime",
  },
  {
    name: "Shelf & Shed",
    kind: "Mobile + web app",
    pitch:
      "The inventory app that answers “do I have it?” for home, garage, truck and job site. Works offline, shares with the household.",
    live: "shelfandshed.vercel.app",
    slug: "shelfandshed",
    image: "/projects/shelfandshed.webp",
    tags: ["iOS app", "Offline-first", "Natural-language search"],
    accent: "pink",
  },
  {
    name: "SwitchTo8",
    kind: "Product site + tools",
    pitch:
      "A guide, toolkit and rent-check calculator for landlords switching their rentals to Section 8, built from real landlord experience.",
    live: "switchto8.vercel.app",
    slug: "section8",
    image: "/projects/switchto8.webp",
    tags: ["JavaScript", "Funnels", "Calculator"],
    accent: "orange",
  },
  {
    name: "Orbitra SaaS MVP",
    kind: "SaaS MVP",
    pitch:
      "Production-ready SaaS starter on Next.js + Supabase: auth, roles, Stripe billing and plain-English AI insights on revenue data.",
    live: "kenneth-saas-dashboard.vercel.app",
    slug: "saas-analytics-dashboard",
    image: "/projects/kenneth-saas-dashboard.webp",
    tags: ["Supabase", "Stripe", "AI insights"],
    accent: "violet",
    demo: true,
  },
  {
    name: "AI Lead-Qualification Agent",
    kind: "AI agent",
    pitch:
      "An LLM agent with tool calling that scores every lead, updates the CRM, drafts email, books calendar slots and pings Slack, with human review.",
    live: "kenneth-ai-workflow.vercel.app",
    slug: "ai-workflow-automation",
    repo: "ai-workflow-automation",
    image: "/projects/kenneth-ai-workflow.webp",
    tags: ["Tool calling", "CRM", "Slack"],
    accent: "lime",
    demo: true,
  },
  {
    name: "AI Support Chatbot",
    kind: "AI chatbot",
    pitch:
      "Website + WhatsApp assistant for a fictional HVAC company: answers from a knowledge base, books jobs and hands off to a human.",
    live: "kenneth-ai-chatbot.vercel.app",
    slug: "ai-customer-support-chatbot",
    repo: "ai-customer-support-chatbot",
    image: "/projects/kenneth-ai-chatbot.webp",
    tags: ["Claude", "OpenAI", "WhatsApp"],
    accent: "orange",
    demo: true,
  },
  {
    name: "Solar Booking Funnel",
    kind: "Landing page + funnel",
    pitch:
      "High-converting landing page with a savings quiz and booking funnel for a fictional solar installer.",
    live: "kenneth-funnel-demo.vercel.app",
    slug: "landing-page-funnel-build",
    repo: "landing-page-funnel-build",
    image: "/projects/kenneth-funnel-demo.webp",
    tags: ["Next.js", "Tailwind", "Quiz"],
    accent: "pink",
    demo: true,
  },
  {
    name: "Website Clone & Redesign",
    kind: "Custom-coded sites",
    pitch:
      "Pixel-faithful clones and modern redesigns of dated small-business sites, rebuilt in fast, SEO-ready Next.js.",
    live: "kenneth-website-redesign.vercel.app",
    slug: "website-clone-redesign",
    repo: "website-clone-redesign",
    image: "/projects/kenneth-website-redesign.webp",
    tags: ["Next.js", "SEO", "Redesign"],
    accent: "violet",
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
  "Three.js",
] as const;

export const processSteps = [
  { cmd: "discover", title: "Discovery", body: "A short call on goals, current tools and what done looks like. You get scope, timeline and a fixed quote." },
  { cmd: "build", title: "Build", body: "Small milestones on a live preview URL, so you click through real progress every few days." },
  { cmd: "deploy", title: "Launch", body: "Tested on real devices, deployed to your domain, analytics on, and a walkthrough of everything shipped." },
  { cmd: "support", title: "Support", body: "Fixes, tweaks and new features after launch, plus clean code and docs your team can own." },
] as const;

/** This site's own source (public). */
export const SOURCE_REPO = "kenneth-sabangan-portfolio";

export const githubRepoUrl = (repo: string) => `https://github.com/${GITHUB_USER}/${repo}`;

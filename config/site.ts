/**
 * Single source of truth for the portfolio's content.
 * Edit this file to change links, demos, services, stack and copy.
 */

// Swap this one value to change the profile photo everywhere (hero + Open Graph alt flows).
// Use a remote URL (add its host to `images.remotePatterns` in next.config.ts)
// or a local file such as "/images/kenneth.jpg".
export const PROFILE_PHOTO_URL = "https://github.com/kennysabangan.png";

// Fill this in when the Upwork profile is ready. While empty, the Upwork card is hidden.
export const UPWORK_URL = "";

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
    "Kenneth Sabangan is a full-stack & AI developer and founder of ScaleSolving LLC. He builds custom-coded AI agents, chatbots, workflow automations, websites, booking funnels and production-ready SaaS MVPs with Next.js, TypeScript and Supabase, and integrates AI into existing apps.",
  links: {
    github: `https://github.com/${GITHUB_USER}`,
    fiverr: "https://www.fiverr.com/ksabanga",
    upwork: UPWORK_URL,
    linkedin: "https://www.linkedin.com/in/ksabangan",
  },
} as const;

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Demos", href: "#demos" },
  { label: "Stack", href: "#stack" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
] as const;

export type Service = {
  title: string;
  pitch: string;
  points: string[];
  image: string;
  imageAlt: string;
};

export const services: Service[] = [
  {
    title: "AI agents, chatbots & workflow automation (custom code + APIs)",
    pitch:
      "Custom-coded AI agents and chatbots built on the Claude and OpenAI APIs, or AI integrated into your existing app.",
    points: [
      "Website and WhatsApp chatbots with human handoff",
      "Lead qualification, CRM, email and Slack workflows",
      "MCP tools, webhooks and API integrations",
    ],
    image: "/images/service-ai.webp",
    imageAlt: "Person chatting on a phone in front of a laptop",
  },
  {
    title: "Custom websites, landing pages & booking funnels",
    pitch:
      "Fast, custom-coded sites and funnels that turn visitors into booked calls, appointments and sales.",
    points: [
      "Landing pages with booking and lead forms",
      "Multi-step funnels with analytics and tracking",
      "Redesigns of slow or dated websites",
    ],
    image: "/images/service-web.webp",
    imageAlt: "Team sketching website wireframes on paper next to a laptop",
  },
  {
    title: "SaaS MVPs, dashboards & admin apps",
    pitch:
      "Production-ready MVPs on Next.js and Supabase, with the auth, billing and dashboards a real product needs.",
    points: [
      "Auth, roles and Stripe billing",
      "Dashboards, admin panels, tables and charts",
      "AI features such as insights and summaries",
    ],
    image: "/images/service-saas.webp",
    imageAlt: "Laptop showing an analytics dashboard with charts",
  },
  {
    title: "Fixes, integrations & taking prototypes to production",
    pitch:
      "Got a no-code or AI-generated prototype that breaks under real use? I make it stable, secure and production-ready.",
    points: [
      "Bug fixes, performance and security cleanup",
      "Stripe, CRM, calendar and third-party API integrations",
      "Deployment, monitoring and handover docs",
    ],
    image: "/images/service-fixes.webp",
    imageAlt: "Laptop showing source code on a clean desk",
  },
];

export type Demo = {
  name: string;
  pitch: string;
  /** Planned live URL (without protocol). */
  liveUrl: string;
  /** GitHub repository name under GITHUB_USER. */
  repo: string;
  /** Screenshot slot: replace with a real screenshot in /public/images when available. */
  image: string;
  imageAlt: string;
  tags: string[];
};

export const demos: Demo[] = [
  {
    name: "AI Customer Support Chatbot",
    pitch:
      "A website and WhatsApp chatbot for a sample clinic that answers FAQs, books appointments and hands off to a human when needed.",
    liveUrl: "kenneth-ai-chatbot.vercel.app",
    repo: "ai-customer-support-chatbot",
    image: "/images/demo-chatbot.webp",
    imageAlt: "Hands typing on a laptop, representing a support chat",
    tags: ["Claude API", "WhatsApp", "Booking"],
  },
  {
    name: "AI Lead-Qualification Agent",
    pitch:
      "Scores inbound leads, updates the CRM, drafts emails, books calendar slots and pings Slack, with a human review step before anything is sent.",
    liveUrl: "kenneth-ai-workflow.vercel.app",
    repo: "ai-workflow-automation",
    image: "/images/demo-workflow.webp",
    imageAlt: "Team working together on laptops around a table",
    tags: ["AI agent", "CRM", "Slack"],
  },
  {
    name: "Landing Page & Booking Funnel",
    pitch:
      "A custom-coded landing page and booking funnel for a fictional fitness studio, built to turn visitors into booked trials.",
    liveUrl: "kenneth-funnel-demo.vercel.app",
    repo: "landing-page-funnel-build",
    image: "/images/demo-funnel.webp",
    imageAlt: "Website design shown on a monitor, tablet and phone",
    tags: ["Next.js", "Tailwind", "Booking"],
  },
  {
    name: "SaaS MVP Dashboard",
    pitch:
      "A production-ready SaaS MVP on Next.js and Supabase with auth, Stripe billing and AI-generated insights on sample data.",
    liveUrl: "kenneth-saas-dashboard.vercel.app",
    repo: "saas-analytics-dashboard",
    image: "/images/demo-dashboard.webp",
    imageAlt: "Monitor displaying an analytics dashboard with charts",
    tags: ["Supabase", "Stripe", "AI insights"],
  },
  {
    name: "Website Clone & Redesign",
    pitch:
      "A dated small-business site rebuilt as a fast, modern, mobile-first experience.",
    liveUrl: "kenneth-website-redesign.vercel.app",
    repo: "website-clone-redesign",
    image: "/images/demo-redesign.webp",
    imageAlt: "Website layouts open in a design tool on a large monitor",
    tags: ["Next.js", "Tailwind", "SEO"],
  },
];

export const techStack: string[] = [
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
  "REST APIs/webhooks",
];

export const processSteps = [
  {
    title: "Discovery",
    body: "A short call to understand your goals, current tools and what success looks like. You get a clear scope, timeline and fixed quote.",
  },
  {
    title: "Build",
    body: "I build in small milestones with a live preview link, so you can click through progress and give feedback early.",
  },
  {
    title: "Launch",
    body: "Testing on real devices, deployment to your domain, analytics set up, and a walkthrough of everything that was built.",
  },
  {
    title: "Support",
    body: "Post-launch fixes, tweaks and new features when you need them, plus clean code and docs your team can own.",
  },
] as const;

export const githubRepoUrl = (repo: string) => `https://github.com/${GITHUB_USER}/${repo}`;

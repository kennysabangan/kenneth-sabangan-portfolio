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
  role: "AI Automation & Web Developer",
  company: "ScaleSolving LLC",
  roleLine: "AI Automation & Web Developer, Founder of ScaleSolving LLC",
  codingSince: 2020,
  yearsCoding: "6+ years coding",
  url: "https://kenneth-sabangan.vercel.app",
  email: "hello@scalesolving.com",
  description:
    "Kenneth Sabangan is an AI automation and web developer and founder of ScaleSolving LLC. He builds AI chatbots, workflow automations, high-converting websites and SaaS dashboards with Next.js and TypeScript.",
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
    title: "AI automation & chatbots",
    pitch:
      "Customer support bots and back-office automations that answer, route and update your tools while you sleep.",
    points: [
      "Chatbots trained on your docs and FAQs",
      "Lead capture, triage and CRM updates",
      "Email, form and spreadsheet workflows",
    ],
    image: "/images/service-ai.webp",
    imageAlt: "Person chatting on a phone in front of a laptop",
  },
  {
    title: "Websites & funnels",
    pitch:
      "Fast, conversion-focused sites and landing pages that turn visitors into booked calls and sales.",
    points: [
      "Landing pages and multi-step funnels",
      "Redesigns of slow or dated sites",
      "SEO metadata, analytics and forms",
    ],
    image: "/images/service-web.webp",
    imageAlt: "Team sketching website wireframes on paper next to a laptop",
  },
  {
    title: "SaaS dashboards",
    pitch:
      "Clean admin panels and analytics dashboards that make your data easy to read and act on.",
    points: [
      "Auth, roles and billing-ready structure",
      "Charts, tables, filters and exports",
      "Integrations with Stripe, Supabase and APIs",
    ],
    image: "/images/service-saas.webp",
    imageAlt: "Laptop showing an analytics dashboard with charts",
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
      "A support assistant that answers questions from a sample store's help docs and hands off to a human when needed.",
    liveUrl: "kenneth-ai-chatbot.vercel.app",
    repo: "ai-customer-support-chatbot",
    image: "/images/demo-chatbot.webp",
    imageAlt: "Hands typing on a laptop, representing a support chat",
    tags: ["Next.js", "LLM API", "RAG"],
  },
  {
    name: "AI Workflow Automation",
    pitch:
      "Turns incoming leads and emails into summarized, prioritized tasks for a sample agency team.",
    liveUrl: "kenneth-ai-workflow.vercel.app",
    repo: "ai-workflow-automation",
    image: "/images/demo-workflow.webp",
    imageAlt: "Team working together on laptops around a table",
    tags: ["TypeScript", "AI", "Webhooks"],
  },
  {
    name: "Landing Page & Funnel Build",
    pitch:
      "A high-converting landing page and booking funnel for a fictional fitness studio.",
    liveUrl: "kenneth-funnel-demo.vercel.app",
    repo: "landing-page-funnel-build",
    image: "/images/demo-funnel.webp",
    imageAlt: "Website design shown on a monitor, tablet and phone",
    tags: ["Next.js", "Tailwind", "Forms"],
  },
  {
    name: "SaaS Analytics Dashboard",
    pitch:
      "Revenue, signups and churn for a sample SaaS product, with filters and clean charts.",
    liveUrl: "kenneth-saas-dashboard.vercel.app",
    repo: "saas-analytics-dashboard",
    image: "/images/demo-dashboard.webp",
    imageAlt: "Monitor displaying an analytics dashboard with charts",
    tags: ["React", "Charts", "TypeScript"],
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

export const techStack: { group: string; items: string[] }[] = [
  {
    group: "Frontend",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "HTML & CSS"],
  },
  {
    group: "Backend & data",
    items: ["Node.js", "Python", "PostgreSQL", "Supabase", "REST APIs"],
  },
  {
    group: "AI & automation",
    items: ["OpenAI API", "Claude API", "RAG & embeddings", "n8n", "Zapier", "Make"],
  },
  {
    group: "Ship & grow",
    items: ["Vercel", "Stripe", "Git & GitHub", "Google Analytics", "SEO"],
  },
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

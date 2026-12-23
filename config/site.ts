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
  url: "https://kenneth-sabangan.vercel.app",
  email: "hello@scalesolving.com",
  description:
    "Kenneth Sabangan is a full-stack and AI developer and the founder of ScaleSolving LLC. He builds AI agents, workflow automation, SaaS products, dashboards and booking websites for growing businesses.",
  links: {
    github: `https://github.com/${GITHUB_USER}`,
    fiverr: "https://www.fiverr.com/ksabanga",
    upwork: UPWORK_URL,
    linkedin: "https://www.linkedin.com/in/ksabangan",
  },
} as const;

export const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Stack", href: "/#stack" },
  { label: "Contact", href: "/#contact" },
] as const;

export const categories = ["AI & Agents", "SaaS & Internal Tools", "Websites & Funnels", "Products"] as const;
export type Category = (typeof categories)[number];

export const inquiryTypes = [
  "AI agent / chatbot",
  "Workflow automation",
  "Website / booking funnel",
  "SaaS MVP / dashboard",
  "Audit & rescue",
] as const;
export type InquiryType = (typeof inquiryTypes)[number];

/**
 * The only repositories this site may link to. Every other repo is private and
 * returns 404 to visitors, so linking one is a type error.
 */
export type PublicRepo =
  | "ai-workflow-automation"
  | "ai-customer-support-chatbot"
  | "landing-page-funnel-build"
  | "website-clone-redesign"
  | "Bar-Boss";

export type Project = {
  slug: string;
  name: string;
  category: Category;
  /** One sentence, outcome first. Shown on the card and under the case-study title. */
  pitch: string;
  /** Live URL without protocol. */
  live: string;
  /** Set only for public repositories. Leave unset for private builds. */
  repo?: PublicRepo;
  /** Real screenshot of the live site, 16:10, in /public/projects. */
  image: string;
  imageAlt: string;
  /** Two or three tags. */
  tags: string[];
  /** Project type preselected when an inquiry starts from this case study. */
  inquiry: InquiryType;
  problem: string;
  solution: string;
  capabilities: { title: string; body: string }[];
  architecture: string;
};

/** Display order for the grid and for next/previous links. */
export const projects: Project[] = [
  {
    slug: "docuflow",
    name: "DocuFlow",
    category: "AI & Agents",
    pitch: "Checks every field on an invoice against the source document before it reaches accounting.",
    live: "kenneth-docuflow.vercel.app",
    image: "/projects/docuflow.webp",
    imageAlt: "DocuFlow showing a supplier invoice beside its extracted fields, with a sales tax mismatch flagged",
    tags: ["Next.js", "Document extraction", "CSV export"],
    inquiry: "AI agent / chatbot",
    problem:
      "Accounts payable teams retype invoices by hand, and automated extraction only helps if someone can trust the result. One misread digit in a tax line becomes a wrong payment.",
    solution:
      "DocuFlow puts the original document and the extracted fields side by side. It scores each field, recalculates the totals and sends a reviewer straight to the few values that need a decision.",
    capabilities: [
      { title: "Split-pane review", body: "Select a field to see exactly where it came from on the page." },
      { title: "Math reconciliation", body: "Line items, subtotal, tax and total are recalculated, and mismatches are explained in plain words." },
      { title: "Review queue", body: "Documents are grouped by needs review, ready and synced, so the exceptions come first." },
      { title: "Clean export", body: "Approved documents export to CSV with the reviewed values." },
    ],
    architecture:
      "Each document moves through extraction, validation checks and human review before export. Checks cover line totals, purchase order match and due dates. The interface reads PDF, image and text files in the browser, up to 15 MB.",
  },
  {
    slug: "onetaprent",
    name: "OneTapRent",
    category: "Products",
    pitch: "Rent, repairs, leases and tenant messages in one app for landlords with 1 to 30 units.",
    live: "onetaprent.vercel.app",
    image: "/projects/onetaprent.webp",
    imageAlt: "OneTapRent home page with a monthly rent summary and tenant payment statuses",
    tags: ["Next.js", "Supabase", "MCP"],
    inquiry: "SaaS MVP / dashboard",
    problem:
      "Small landlords run their business across spreadsheets, text threads and bank alerts. Late rent and open repairs are easy to miss, and most property software is priced for large portfolios.",
    solution:
      "OneTapRent keeps rent, repairs, leases and tenant messaging in one place. A Claude connector lets the owner ask what is overdue and approve a reminder from a chat.",
    capabilities: [
      { title: "Rent tracking", body: "Record Zelle, cash and check payments, and see who still owes for the month." },
      { title: "Automatic reminders", body: "Text and email reminders stop as soon as the rent is marked paid." },
      { title: "Leases and repairs", body: "Leases are signed on any phone, and tenants report repairs from a link without an account." },
      { title: "Claude connector", body: "Owners can run daily tasks from a chat, and nothing is sent until they confirm it." },
    ],
    architecture:
      "A Next.js application on Supabase, with an MCP server that exposes the same actions to Claude. Actions that send a message or record money return a preview first and run only after the owner confirms.",
  },
  {
    slug: "orbitra",
    name: "Orbitra",
    category: "SaaS & Internal Tools",
    pitch: "Revenue, retention and billing in one dashboard, with working test-mode checkout.",
    live: "kenneth-saas-dashboard.vercel.app",
    image: "/projects/orbitra.webp",
    imageAlt: "Orbitra executive dashboard with recurring revenue, retention, active workspaces and churn",
    tags: ["Next.js", "Stripe", "Role-based access"],
    inquiry: "SaaS MVP / dashboard",
    problem:
      "Subscription businesses often answer simple revenue questions by exporting data from several tools. By the time the spreadsheet is ready, the numbers have changed.",
    solution:
      "Orbitra brings recurring revenue, retention, churn, customers and payments into one workspace. Visitors can sign in as an admin or a member and see how access differs by role.",
    capabilities: [
      { title: "Revenue reporting", body: "Recurring revenue split into new, expansion, contraction and churn, compared with the previous period." },
      { title: "Date and plan filters", body: "Every figure updates for 7, 30 or 90 days, or for 12 months." },
      { title: "Stripe checkout", body: "Plans open real Stripe Payment Links in test mode, so the full purchase can be tried safely." },
      { title: "Admin and member roles", body: "Admins manage billing and team. Members see customers, payments and reports." },
    ],
    architecture:
      "A Next.js application with a role-aware sign-in, separate views for customers, payments, billing and reports, and Stripe Payment Links running in test mode.",
  },
  {
    slug: "flowzap",
    name: "FlowZap",
    category: "AI & Agents",
    pitch: "Automates lead follow-up, invoices and support replies, with every step visible and testable.",
    live: "kenneth-ai-workflow.vercel.app",
    repo: "ai-workflow-automation",
    image: "/projects/flowzap.webp",
    imageAlt: "FlowZap home screen listing six automations with on and off switches",
    tags: ["Next.js", "Workflow builder", "AI steps"],
    inquiry: "Workflow automation",
    problem:
      "Teams copy the same details between forms, inboxes, accounting and chat all day. When an automation does exist, few people can tell what it did or why it failed.",
    solution:
      "FlowZap lets a non-technical user build an automation step by step, test it, and read what happened at each step. Automations can be switched on or off from one list.",
    capabilities: [
      { title: "Step-by-step editor", body: "Choose a trigger, add actions and test each step before turning it on." },
      { title: "Run history", body: "Every run records its steps, so a failure can be traced to one action." },
      { title: "Ready-made templates", body: "Start from lead follow-up, invoices, support replies or client onboarding." },
      { title: "Live switches", body: "Pause or resume any automation without editing it." },
    ],
    architecture:
      "A Next.js application organized around automations, runs, templates and connected apps. Each automation is an ordered list of steps, and the runner processes them one at a time and records the result.",
  },
  {
    slug: "clienthub",
    name: "ClientHub",
    category: "SaaS & Internal Tools",
    pitch: "One workspace for an agency's sales pipeline and the portal its clients log in to.",
    live: "kenneth-clienthub.vercel.app",
    image: "/projects/clienthub.webp",
    imageAlt: "ClientHub pipeline board with deals grouped by lead, qualified, proposal, negotiation and won",
    tags: ["Next.js", "CRM pipeline", "Client portal"],
    inquiry: "SaaS MVP / dashboard",
    problem:
      "Agencies track deals in one tool, deliverables in another and invoices in a third. Clients then ask for updates by email because they cannot see any of it.",
    solution:
      "ClientHub joins the internal pipeline and the client portal. Staff manage deals, clients and invoices, then switch views to see exactly what the client sees.",
    capabilities: [
      { title: "Pipeline board", body: "Deals show owner, value, next step and due date, with totals for every stage." },
      { title: "Board and list views", body: "Work visually or scan the same deals in a table." },
      { title: "Client portal", body: "Clients follow deliverables, invoices and messages in their own view." },
      { title: "Instant view switch", body: "Move between the agency and client workspaces in one click." },
    ],
    architecture:
      "A Next.js application with separate agency and portal route groups in one codebase. Each side has its own navigation and shows only the information that audience needs.",
  },
  {
    slug: "halden-support",
    name: "Halden Support",
    category: "AI & Agents",
    pitch: "Answers common store questions right away and passes the rest to a person with full context.",
    live: "kenneth-ai-chatbot.vercel.app",
    repo: "ai-customer-support-chatbot",
    image: "/projects/halden-support.webp",
    imageAlt: "Halden storefront with the support messenger open and suggested questions listed",
    tags: ["Next.js", "Knowledge base", "Human handoff"],
    inquiry: "AI agent / chatbot",
    problem:
      "Most support questions repeat: where is my order, how do I return this, why was I charged twice. Staff spend the day on those while the difficult cases wait.",
    solution:
      "Halden Support answers from the store's help content and handles refunds, deliveries and returns in the chat. When a person is needed, the conversation moves to the team inbox.",
    capabilities: [
      { title: "Storefront messenger", body: "Suggested questions, order help and help articles sit inside the shop." },
      { title: "Knowledge-base answers", body: "Replies come from the store's own policies and help articles." },
      { title: "Human handoff", body: "Customers can ask for a person at any time without repeating themselves." },
      { title: "Team inbox and reports", body: "Staff see who is waiting, reply in the same thread and review results." },
    ],
    architecture:
      "One Next.js application serves the storefront messenger, team inbox, help center and reports. The customer and the support team work in the same conversation, so context carries over at handoff.",
  },
  {
    slug: "leadpulse",
    name: "LeadPulse",
    category: "SaaS & Internal Tools",
    pitch: "Turns raw company records into a scored, deduplicated lead list that is ready to export.",
    live: "kenneth-leadpulse.vercel.app",
    image: "/projects/leadpulse.webp",
    imageAlt: "LeadPulse table of scored dental and medspa leads with filters for tier, industry and company size",
    tags: ["Next.js", "Data enrichment", "Lead scoring"],
    inquiry: "Workflow automation",
    problem:
      "Purchased lead lists arrive with duplicates, missing contacts and no sense of fit. Sales teams lose hours cleaning rows before they can make a single call.",
    solution:
      "LeadPulse collects raw records, removes duplicates, adds company and contact details, and scores each lead against an ideal customer profile. The team starts with the best matches.",
    capabilities: [
      { title: "Visible pipeline", body: "Counts for collected, deduplicated, enriched and verified records appear at every stage." },
      { title: "Fit scoring", body: "Company fit, buying signals, technology match and contact quality add up to one score." },
      { title: "Faceted filters", body: "Narrow by tier, industry, size, location and verified email." },
      { title: "CSV and JSON export", body: "Send the current view to a spreadsheet, a script or a CRM import." },
    ],
    architecture:
      "Records pass through collection, normalization, deduplication, enrichment and scoring in order. The raw records stay available beside the final list, so every removed duplicate can be checked.",
  },
  {
    slug: "mcp-playground",
    name: "MCP Playground",
    category: "AI & Agents",
    pitch: "Shows exactly what an AI assistant can read and change before you connect it to business data.",
    live: "kenneth-mcp-playground.vercel.app",
    image: "/projects/mcp-playground.webp",
    imageAlt: "MCP Playground with a list of tools, a prompt runner and a request inspector",
    tags: ["Next.js", "MCP", "JSON-RPC 2.0"],
    inquiry: "AI agent / chatbot",
    problem:
      "Connecting an AI assistant to company systems raises a fair question: what can it actually do? Without a way to inspect each request, teams have to take the answer on trust.",
    solution:
      "MCP Playground runs six typed tools against a live server and shows every message in both directions. Switching the token between read-only and read and write shows how access limits behave.",
    capabilities: [
      { title: "Six typed tools", body: "Accounts, overdue invoices, calendar slots, revenue, payment reminders and CRM notes." },
      { title: "Prompt runner", body: "A business question becomes a plan, then a series of live tool calls." },
      { title: "Token scope switch", body: "Compare what a read-only token and a write token are allowed to do." },
      { title: "Message inspector", body: "Read each raw JSON-RPC request and response with its timing and status." },
    ],
    architecture:
      "A Next.js route serves the MCP endpoint over JSON-RPC 2.0. Every tool publishes an input and output schema and declares the permission it needs. The same server can be connected to Claude Desktop.",
  },
  {
    slug: "reducetax",
    name: "ReduceTax",
    category: "Products",
    pitch: "Turns client tax data into a presentation-ready strategy proposal in minutes.",
    live: "reducetax.vercel.app",
    image: "/projects/reducetax.webp",
    imageAlt: "ReduceTax home page with the headline Client-Ready Tax Proposals in Minutes",
    tags: ["Next.js", "TypeScript", "Proposal builder"],
    inquiry: "SaaS MVP / dashboard",
    problem:
      "Tax advisors build multi-year strategy proposals in spreadsheets and then format them by hand. The work is slow, and one wrong formula can cost a client's confidence.",
    solution:
      "ReduceTax takes the client's figures, applies the chosen strategies and produces a proposal the advisor can present. Savings, costs and cash flow are calculated together.",
    capabilities: [
      { title: "Multi-year projections", body: "Compare baseline tax with strategy tax across three years." },
      { title: "Client dashboard", body: "Total savings, net cash benefit and yearly cash flow appear on the opening page." },
      { title: "Strategy selection", body: "Advisors choose the strategies that fit and see the combined effect." },
      { title: "Presentation output", body: "The finished proposal is ready to walk through with a client." },
    ],
    architecture:
      "A Next.js and TypeScript application with advisor accounts. Each proposal opens with a dashboard that totals savings, net cash benefit and yearly cash flow for the client.",
  },
  {
    slug: "vibe-code-rescue",
    name: "Vibe-Code Rescue",
    category: "SaaS & Internal Tools",
    pitch: "Finds the security gaps in an AI-built app, fixes them and proves each fix with a live check.",
    live: "kenneth-vibecode-rescue.vercel.app",
    image: "/projects/vibe-code-rescue.webp",
    imageAlt: "Vibe-Code Rescue audit console listing findings by severity beside attacks to run on a sample app",
    tags: ["Next.js", "Supabase", "Stripe"],
    inquiry: "Audit & rescue",
    problem:
      "Apps built quickly with AI tools often look finished while exposing customer data, accepting forged payment events or breaking on a phone. The owner usually finds out from a customer.",
    solution:
      "This console audits a sample Next.js and Stripe app with typical faults. Visitors can attack the original version, read each finding, and repeat the same attacks on the hardened version.",
    capabilities: [
      { title: "Live attack checks", body: "Try to open the admin page, read another user's invoices or forge a payment event." },
      { title: "Findings by severity", body: "Eight findings explain the business risk before the technical detail." },
      { title: "Before and after code", body: "Each fix shows the exact lines removed and added." },
      { title: "Verification", body: "The same checks run again after the rescue to confirm the result." },
    ],
    architecture:
      "The console runs its attacks against a sample invoicing app with a real database and webhook handler. Fixes cover row-level security, server-only keys, webhook signatures, duplicate events and query count.",
  },
  {
    slug: "alderway",
    name: "Alderway",
    category: "Websites & Funnels",
    pitch: "Takes a visitor from first impression to a booked call without leaving the site.",
    live: "kenneth-funnel-demo.vercel.app",
    repo: "landing-page-funnel-build",
    image: "/projects/alderway.webp",
    imageAlt: "Alderway landing page with the headline More booked calls from the traffic you already have",
    tags: ["Next.js", "Booking flow", "Stripe"],
    inquiry: "Website / booking funnel",
    problem:
      "Many service websites explain the business and then stop at a contact form. Interested visitors leave, and the owner spends days trading messages to agree on a time.",
    solution:
      "Alderway pairs a focused landing page with an estimator and a booking flow. Visitors see what a better page could be worth, choose a time and confirm in one sitting.",
    capabilities: [
      { title: "Live slot picker", body: "Available times appear on the page, so booking takes a few clicks." },
      { title: "Revenue estimator", body: "Two sliders show the possible gain, with the full calculation written out." },
      { title: "Clear fixed pricing", body: "Each plan leads directly to booking with the choice already made." },
      { title: "One next step", body: "Every section leads to the same action, on desktop and on a phone." },
    ],
    architecture:
      "A Next.js site with a separate booking route. The estimator and pricing plans pass their selections through the URL, so the booking page opens with the right context.",
  },
  {
    slug: "ferraros-trattoria",
    name: "Ferraro's Trattoria",
    category: "Websites & Funnels",
    pitch: "Rebuilds a dated restaurant website around the one thing guests want: a table.",
    live: "kenneth-website-redesign.vercel.app",
    repo: "website-clone-redesign",
    image: "/projects/ferraros-trattoria.webp",
    imageAlt: "Drag comparison of the 2009 Ferraro's restaurant website and its modern redesign",
    tags: ["Next.js", "Redesign", "Reservations"],
    inquiry: "Website / booking funnel",
    problem:
      "An older restaurant site hides its menu in a PDF, takes bookings only by phone and is hard to read on a small screen. Hungry visitors choose somewhere else.",
    solution:
      "The rebuild keeps the restaurant's identity and puts the menu, hours and reservations first. A draggable comparison shows the 2009 site and the new one in the same frame.",
    capabilities: [
      { title: "Before and after", body: "Drag to compare both versions in a desktop or phone frame." },
      { title: "Reservation bar", body: "Guests check open tables and reserve from the top of the page, day or night." },
      { title: "Readable menu", body: "Every dish and price is on the page, sorted by course." },
      { title: "Phone-first layout", body: "Address, hours and a tap-to-call number are easy to reach." },
    ],
    architecture:
      "Both versions are complete, browsable pages inside one Next.js project. Visitors can compare them in matching frames, then open and browse each one on its own.",
  },
  {
    slug: "shelf-and-shed",
    name: "Shelf & Shed",
    category: "Products",
    pitch: "Answers “do I have it?” for the home, garage and job site, even without a signal.",
    live: "shelfandshed.vercel.app",
    image: "/projects/shelfandshed.webp",
    imageAlt: "Shelf & Shed home page with two phones showing a search for eggs and the answer",
    tags: ["Offline-first", "Mobile app", "Plain-language search"],
    inquiry: "SaaS MVP / dashboard",
    problem:
      "People buy things they already own because they cannot check from the store. Traditional inventory apps ask for too much typing, and many stop working where the signal does.",
    solution:
      "Shelf & Shed keeps the inventory on the phone and answers plain questions in a second. A photo of a shelf adds items, and the whole household shares one list.",
    capabilities: [
      { title: "Works offline", body: "Search and updates keep working in a basement, a garage or a store aisle." },
      { title: "Ask in plain words", body: "Type or say what you need and see how many you have and where." },
      { title: "Add by photo", body: "Take a picture of a shelf, then confirm the items it recognized." },
      { title: "Shared household list", body: "Everyone sees the same stock, and items that run out join the shopping list." },
    ],
    architecture:
      "The inventory lives on the device first and syncs with the household when a connection returns. Language features sit on top of that local data, so everyday lookups do not depend on the network.",
  },
  {
    slug: "switchto8",
    name: "SwitchTo8",
    category: "Products",
    pitch: "Walks landlords through moving a rental to Section 8, starting with the rent they can ask.",
    live: "switchto8.vercel.app",
    image: "/projects/switchto8.webp",
    imageAlt: "SwitchTo8 home page for landlords moving rentals to Section 8",
    tags: ["JavaScript", "Rent calculator", "Guided toolkit"],
    inquiry: "Website / booking funnel",
    problem:
      "Section 8 rules are spread across agency websites and long documents. Landlords cannot easily tell what rent they may charge or what to do first.",
    solution:
      "SwitchTo8 combines a practical guide, a toolkit and a rent-check calculator. Landlords see a likely rent limit for their property and then follow the steps in order.",
    capabilities: [
      { title: "Rent-check calculator", body: "Estimate the rent limit for a property and see where the figure comes from." },
      { title: "Step-by-step guide", body: "Each stage covers one task, from the first check to a signed contract." },
      { title: "Landlord toolkit", body: "Checklists and documents help prepare a home for inspection." },
      { title: "Early-access list", body: "Visitors can check their number for free and join the list." },
    ],
    architecture:
      "A lightweight JavaScript site with the calculator built into the main journey. The guide, calculator and toolkit share one path, so a visitor always has a clear next step.",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** Real products are described as products; everything else is a demo with sample data. */
export const isProduct = (p: Project) => p.category === "Products";

export const proofPoints = [
  { value: "6+", label: "years coding" },
  { value: String(projects.filter((p) => !isProduct(p)).length), label: "live interactive demos" },
  { value: String(projects.filter(isProduct).length), label: "shipped products" },
  { value: "Founder", label: `of ${site.company}` },
];

/**
 * Side projects. `repo` is set only for public repos; `live` only for public sites.
 * Rows with neither are listed as private, without a link.
 */
export const archive: { name: string; note: string; lang: string; year: number; repo?: PublicRepo; live?: string }[] = [
  { name: "Bar-Boss", note: "Inventory control for bar owners to track stock and costs", lang: "JavaScript", year: 2022, repo: "Bar-Boss" },
  { name: "Tic-tac-toe", note: "A game against a computer opponent that cannot be beaten", lang: "TypeScript", year: 2023, live: "kennysabangan.github.io/tictactoe/" },
  { name: "Wordle", note: "The word game rebuilt from scratch", lang: "Vue", year: 2023, live: "kennysabangan.github.io/wordle/" },
  { name: "RhythmPass", note: "Socials, classes and festivals for dancers, by city", lang: "TypeScript", year: 2026 },
  { name: "Polymarket Bot", note: "Paper-trading bot with a real-time engine and dashboard", lang: "TypeScript", year: 2026 },
  { name: "Market Price Comparison", note: "Prices compared across Polymarket and Kalshi", lang: "Python", year: 2026 },
  { name: "Daily Market Brief", note: "Automated video briefings, from script to finished render", lang: "TypeScript", year: 2026 },
  { name: "Etsy Print Store", note: "Automated print-on-demand store with a dashboard", lang: "JavaScript", year: 2026 },
  { name: "Atlas", note: "Accountability partner for entrepreneurs", lang: "TypeScript", year: 2026 },
  { name: "Sorting Visualizer", note: "Animated view of how sorting algorithms work", lang: "TypeScript", year: 2024 },
  { name: "CS50 AI", note: "Harvard course projects in search, learning and language", lang: "Python", year: 2023 },
];

export const services = [
  {
    title: "AI agents and workflow automation",
    body: "Assistants that answer customers, process documents and move work between your CRM, email, calendar and Slack. Built new, or added to the app you already have.",
  },
  {
    title: "Websites, landing pages and booking funnels",
    body: "Fast, custom-coded sites that lead visitors to a booking or a purchase, with forms, payments, analytics and search basics in place.",
  },
  {
    title: "SaaS products, dashboards and internal tools",
    body: "Accounts, roles, billing, reporting and admin screens for a first version you can put in front of paying users.",
  },
  {
    title: "Audits, fixes and integrations",
    body: "A security and reliability review for no-code or AI-built apps, followed by the fixes. Stripe, CRM, calendar and webhook connections included.",
  },
] as const;

export const techStack = [
  { group: "Application", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
  { group: "Data and backend", items: ["Supabase", "PostgreSQL", "Node.js", "Python"] },
  { group: "AI", items: ["Claude API", "OpenAI API", "MCP"] },
  { group: "Payments and delivery", items: ["Stripe", "REST APIs", "Webhooks", "Vercel"] },
] as const;

export const githubRepoUrl = (repo: PublicRepo) => `https://github.com/${GITHUB_USER}/${repo}`;

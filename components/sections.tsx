import Image from "next/image";
import {
  PROFILE_PHOTO_URL,
  SOURCE_REPO,
  archive,
  githubRepoUrl,
  navLinks,
  processSteps,
  projects,
  services,
  site,
  stats,
  techStack,
  type Project,
} from "@/config/site";
import {
  CopyEmail,
  CountUp,
  LetterReveal,
  Magnetic,
  Reveal,
  Scramble,
  Terminal,
  Tilt,
} from "./fx";

const ACCENT: Record<Project["accent"], string> = {
  blue: "bg-blue text-white",
  lime: "bg-lime text-ink",
  pink: "bg-pink text-white",
  orange: "bg-orange text-ink",
  violet: "bg-violet text-white",
};

const SHADOW: Record<Project["accent"], string> = {
  blue: "shadow-[8px_8px_0_0_#2b4cff]",
  lime: "shadow-[8px_8px_0_0_#c8ff2e]",
  pink: "shadow-[8px_8px_0_0_#ff4fa3]",
  orange: "shadow-[8px_8px_0_0_#ff7a1a]",
  violet: "shadow-[8px_8px_0_0_#7c5cff]",
};

function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

function Btn({
  href,
  children,
  variant = "primary",
  external,
  label,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "lime" | "ghost";
  external?: boolean;
  label?: string;
}) {
  const v = {
    primary: "bg-ink text-white shadow-[5px_5px_0_0_#c8ff2e]",
    lime: "bg-lime text-ink shadow-[5px_5px_0_0_#0a0a0a]",
    ghost: "bg-white text-ink shadow-[5px_5px_0_0_#0a0a0a]",
  }[variant];
  return (
    <Magnetic>
      <a
        href={href}
        aria-label={label}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-ink px-6 py-3 font-mono text-sm font-bold whitespace-nowrap transition-[transform,box-shadow] duration-200 hover:-translate-y-1 active:translate-y-0 active:shadow-none ${v}`}
      >
        {children}
      </a>
    </Magnetic>
  );
}

function SectionTitle({ index, title, sub }: { index: string; title: React.ReactNode; sub?: string }) {
  return (
    <Reveal>
      <p className="font-mono text-sm font-bold text-blue">
        <span className="text-ink/40">{"//"}</span> {index}
      </p>
      <h2 className="mt-3 text-[clamp(2.4rem,7vw,5.5rem)] leading-[0.95] font-black tracking-tighter text-balance text-ink uppercase">
        {title}
      </h2>
      {sub ? <p className="mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-muted">{sub}</p> : null}
    </Reveal>
  );
}

/* ---------------- Header ---------------- */

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 rounded-full border-2 border-ink bg-paper/85 pr-2 pl-4 shadow-[4px_4px_0_0_#0a0a0a] backdrop-blur-md">
        <a href="#top" className="flex min-w-0 items-center gap-2 font-mono text-sm font-bold text-ink">
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-lime text-xs ring-2 ring-ink">KS</span>
          <span className="truncate">
            ~/kenneth<span className="hidden sm:inline">-sabangan</span>
          </span>
        </a>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3 py-2 font-mono text-sm text-ink transition-colors hover:bg-ink hover:text-lime"
            >
              <span className="text-blue">0{i + 1}.</span>
              <Scramble text={l.label} />
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full bg-ink px-4 font-mono text-sm font-bold text-lime transition-transform hover:scale-105"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-lime" />
          </span>
          hire me
        </a>
      </div>
    </header>
  );
}

/* ---------------- Hero ---------------- */

export function Hero() {
  return (
    <section id="top" className="bg-grid relative overflow-clip pt-28 pb-16 sm:pt-32 md:pb-24">
      <Container className="relative">
        <Reveal y={20}>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-bold sm:text-sm">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-white px-3 py-1.5">
              <span className="size-2 rounded-full bg-[#28c840]" /> available for work
            </span>
            <span className="rounded-full border-2 border-ink bg-lime px-3 py-1.5">est. {site.codingSince}</span>
            <span className="rounded-full border-2 border-ink bg-pink px-3 py-1.5 text-white">founder @ {site.company}</span>
          </div>
        </Reveal>

        <h1 className="mt-6 font-black tracking-tighter text-ink uppercase">
          <span className="block overflow-hidden text-[clamp(3.2rem,13.5vw,12rem)] leading-[0.85]">
            <LetterReveal text="Kenneth" />
          </span>
          <span className="block overflow-hidden text-[clamp(3.2rem,13.5vw,12rem)] leading-[0.95]">
            <LetterReveal text="Sabangan" delay={0.25} className="text-outline" />
            <span className="sr-only">,</span>
          </span>
          <span className="mt-4 block text-[clamp(1.6rem,4.4vw,3.6rem)] leading-none normal-case">
            <span className="animate-gradient bg-[linear-gradient(90deg,#2b4cff,#7c5cff,#ff4fa3,#ff7a1a,#2b4cff)] bg-clip-text text-transparent">
              Full-Stack &amp; AI Developer
            </span>
          </span>
        </h1>

        <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1fr_0.85fr]">
          <div className="order-2 min-w-0 lg:order-1">
            <Reveal delay={0.4}>
              <p className="max-w-xl text-lg leading-relaxed text-pretty text-muted sm:text-xl">
                I ship{" "}
                <em className="font-display text-[1.25em] text-ink">custom-coded AI agents</em>, chatbots, SaaS products
                and websites, or integrate AI into your existing app. Production-ready, not prototypes.
              </p>
            </Reveal>
            <Reveal delay={0.55}>
              <div className="mt-8 flex flex-wrap gap-4">
                <Btn href="#work">see the work ↓</Btn>
                <Btn href="#contact" variant="lime">
                  start a project →
                </Btn>
              </div>
            </Reveal>
            <Reveal delay={0.7} className="mt-10">
              <Terminal />
            </Reveal>
          </div>

          <div className="relative order-1 mx-auto w-full max-w-[440px] min-w-0 lg:order-2 lg:mr-0">
            <Reveal y={30}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border-2 border-ink bg-white shadow-[10px_10px_0_0_#2b4cff]">
                <Image
                  src={PROFILE_PHOTO_URL}
                  alt={`Photo of ${site.name}`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 440px, 90vw"
                  className="object-cover object-[62%_35%]"
                />
              </div>
              <div className="absolute -bottom-4 left-4 max-w-[calc(100%-2rem)] rotate-[-3deg] rounded-xl border-2 border-ink bg-lime px-4 py-2 shadow-[4px_4px_0_0_#0a0a0a]">
                <p className="font-black tracking-tight text-ink">{site.name}</p>
                <p className="font-mono text-xs font-bold text-ink/70">full-stack &amp; ai developer</p>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ---------------- Marquee ---------------- */

export function MarqueeBand() {
  const row = [...techStack, ...techStack];
  return (
    <section aria-label="Tech I ship with" className="relative overflow-clip py-10">
      <div className="-rotate-2 border-y-2 border-ink bg-lime py-3">
        <div className="animate-marquee flex w-max gap-8 font-mono text-xl font-black whitespace-nowrap text-ink uppercase sm:text-2xl">
          {row.map((t, i) => (
            <span key={i} className="flex items-center gap-8">
              {t} <span className="text-blue">✦</span>
            </span>
          ))}
        </div>
      </div>
      <div className="mt-1 rotate-1 border-y-2 border-ink bg-white py-3">
        <div className="animate-marquee-reverse flex w-max gap-8 font-mono text-xl font-black whitespace-nowrap text-ink uppercase sm:text-2xl">
          {["ai agents", "chatbots", "saas mvps", "automations", "landing pages", "integrations", "ai agents", "chatbots", "saas mvps", "automations", "landing pages", "integrations"].map((t, i) => (
            <span key={i} className="flex items-center gap-8">
              {t} <span className="text-pink">●</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Stats ---------------- */

export function Stats() {
  const colors = ["bg-blue text-white", "bg-pink text-white", "bg-lime text-ink", "bg-orange text-ink"];
  return (
    <section className="pb-8">
      <Container className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <div
              className={`h-full rounded-3xl border-2 border-ink p-5 shadow-[6px_6px_0_0_#0a0a0a] transition-transform duration-300 hover:-translate-y-1.5 hover:rotate-[-1.5deg] sm:p-7 ${colors[i]}`}
            >
              <p className="text-[clamp(2.4rem,6vw,4.5rem)] leading-none font-black tracking-tighter">
                <CountUp to={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 font-mono text-xs font-bold sm:text-sm">{s.label}</p>
            </div>
          </Reveal>
        ))}
      </Container>
    </section>
  );
}

/* ---------------- Work ---------------- */

function ProjectCard({ p, big = false }: { p: Project; big?: boolean }) {
  return (
    <Tilt className={`group h-full rounded-3xl border-2 border-ink bg-white ${SHADOW[p.accent]}`}>
      <article className="flex h-full flex-col overflow-hidden rounded-[1.4rem]">
        <div className="flex items-center gap-2 border-b-2 border-ink bg-paper px-4 py-2.5">
          <span className="size-3 shrink-0 rounded-full border border-ink bg-[#ff5f57]" />
          <span className="size-3 shrink-0 rounded-full border border-ink bg-[#febc2e]" />
          <span className="size-3 shrink-0 rounded-full border border-ink bg-[#28c840]" />
          <span className="ml-2 min-w-0 rounded-full bg-white px-3 py-0.5 font-mono text-[11px] leading-snug break-all text-muted ring-1 ring-ink/15 sm:text-xs">
            {p.live}
          </span>
        </div>
        <a
          href={`https://${p.live}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${p.name} live`}
          className={`relative block overflow-hidden border-b-2 border-ink bg-paper ${big ? "aspect-[16/9]" : "aspect-[16/10]"}`}
        >
          <Image
            src={p.image}
            alt={`Screenshot of ${p.name}`}
            fill
            sizes={big ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
          <span className="absolute top-3 right-3 grid size-12 translate-y-2 scale-75 place-items-center rounded-full border-2 border-ink bg-lime font-black opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100">
            ↗
          </span>
        </a>
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`rounded-full border-2 border-ink px-3 py-0.5 font-mono text-xs font-bold ${ACCENT[p.accent]}`}>
              {p.kind}
            </span>
            {p.demo ? (
              <span className="rounded-full border-2 border-dashed border-ink bg-white px-3 py-0.5 font-mono text-xs font-bold text-ink">
                demo · sample data
              </span>
            ) : (
              <span className="rounded-full border-2 border-ink bg-lime px-3 py-0.5 font-mono text-xs font-bold text-ink">
                ● real product
              </span>
            )}
            {p.repo ? null : (
              <span className="rounded-full border-2 border-ink bg-paper px-3 py-0.5 font-mono text-xs font-bold text-ink">
                🔒 Private build
              </span>
            )}
          </div>
          <h3 className={`mt-3 leading-tight font-black tracking-tight text-ink ${big ? "text-3xl sm:text-4xl" : "text-2xl"}`}>
            {p.name}
          </h3>
          <p className="mt-2 flex-1 leading-relaxed text-muted">{p.pitch}</p>
          <p className="mt-4 font-mono text-xs text-ink/70">
            {p.tags.map((t) => (
              <span key={t} className="mr-3 inline-block">
                #{t.toLowerCase().replace(/\s+/g, "-")}
              </span>
            ))}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={`https://${p.live}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full border-2 border-ink bg-ink px-4 font-mono text-sm font-bold text-white transition-colors hover:bg-blue"
            >
              live ↗
            </a>
            {p.repo ? (
              <a
                href={githubRepoUrl(p.repo)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${p.name} source code on GitHub`}
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full border-2 border-ink bg-white px-4 font-mono text-sm font-bold text-ink transition-colors hover:bg-lime"
              >
                {"</> code"}
              </a>
            ) : null}
          </div>
        </div>
      </article>
    </Tilt>
  );
}

function ProjectGrid({ items, children }: { items: Project[]; children?: React.ReactNode }) {
  const [first, second, ...rest] = items;
  return (
    <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
      <Reveal className="min-w-0 sm:col-span-2">
        <ProjectCard p={first} big />
      </Reveal>
      {second ? (
        <Reveal delay={0.1} className="min-w-0">
          <ProjectCard p={second} />
        </Reveal>
      ) : null}
      {rest.map((p, i) => (
        <Reveal key={p.slug} delay={(i % 3) * 0.08} className="min-w-0">
          <ProjectCard p={p} />
        </Reveal>
      ))}
      {children}
    </div>
  );
}

export function Work() {
  const products = projects.filter((p) => !p.demo);
  const demos = projects.filter((p) => p.demo);
  return (
    <section id="work" className="py-20 md:py-28">
      <Container>
        <SectionTitle
          index="01. products"
          title={
            <>
              Real products,{" "}
              <span className="inline-block -rotate-2 rounded-xl border-2 border-ink bg-lime px-3 shadow-[5px_5px_0_0_#0a0a0a]">shipped</span>{" "}
              &amp; live
            </>
          }
          sub="Apps I designed, built and launched myself. The code is private, but the live sites are open to try."
        />
        <ProjectGrid items={products}>
          <Reveal delay={0.16} className="min-w-0">
            <a
              href="#contact"
              className="group animate-gradient flex h-full min-h-80 flex-col justify-between overflow-hidden rounded-3xl border-2 border-dashed border-ink bg-[linear-gradient(135deg,#c8ff2e,#7c5cff,#ff4fa3)] p-6 text-ink shadow-[8px_8px_0_0_#0a0a0a] transition-transform duration-300 hover:-rotate-1"
            >
              <span className="font-mono text-sm font-bold">{"// next up"}</span>
              <span className="text-4xl leading-[0.95] font-black tracking-tighter uppercase sm:text-5xl">
                Your project <span className="inline-block transition-transform duration-300 group-hover:translate-x-2">→</span>
              </span>
              <span className="font-mono text-sm font-bold">slot open · let&apos;s ship it</span>
            </a>
          </Reveal>
        </ProjectGrid>

        <div id="demos" className="mt-28 scroll-mt-24">
          <SectionTitle
            index="01b. demo_builds"
            title={
              <>
                Demo builds{" "}
                <span className="font-display font-normal normal-case italic">you can try</span>
              </>
            }
            sub="Working demos of the kind of thing clients hire me for. The businesses and data are fictional, but the code is real and the apps run live."
          />
          <ProjectGrid items={demos} />
        </div>
      </Container>
    </section>
  );
}

/* ---------------- Archive ---------------- */

const LANG_COLOR: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  Vue: "#41b883",
};

export function Archive() {
  const row =
    "grid grid-cols-[auto_1fr_auto] items-baseline gap-x-3 gap-y-1 rounded-lg px-2 py-3 sm:grid-cols-[3.5rem_14rem_1fr_7rem_6.5rem]";
  return (
    <section aria-labelledby="archive-title" className="pb-20 md:pb-28">
      <Container>
        <Reveal>
          <div className="overflow-hidden rounded-3xl border-2 border-ink bg-white text-ink shadow-[8px_8px_0_0_#7c5cff]">
            <div className="flex items-center gap-2 border-b-2 border-ink bg-paper px-5 py-3">
              <span className="size-3 shrink-0 rounded-full border border-ink bg-[#ff5f57]" />
              <span className="size-3 shrink-0 rounded-full border border-ink bg-[#febc2e]" />
              <span className="size-3 shrink-0 rounded-full border border-ink bg-[#28c840]" />
              <h3 id="archive-title" className="ml-2 min-w-0 font-mono text-sm leading-snug break-words text-muted">
                ~/github/{site.links.github.split("/").pop()} — more side quests
              </h3>
            </div>
            <div className="p-4 font-mono text-sm sm:p-6">
              <p className="mb-4 text-muted">
                <span className="font-bold text-blue">➜</span> ls ./experiments --sort=fun
              </p>
              <ul className="divide-y divide-ink/10">
                {archive.map((a) => {
                  const href = a.live ? `https://${a.live}` : a.repo ? githubRepoUrl(a.repo) : null;
                  const cells = (
                    <>
                      <span className="text-ink/50">{a.year}</span>
                      <span className="min-w-0 font-bold break-all text-blue group-hover:text-ink">{a.name}</span>
                      <span className="col-span-3 row-start-2 text-ink/75 sm:col-span-1 sm:row-start-auto">{a.note}</span>
                      <span className="hidden items-center gap-2 text-xs text-ink/60 sm:flex">
                        <span className="size-2.5 shrink-0 rounded-full" style={{ background: LANG_COLOR[a.lang] ?? "#999" }} />
                        {a.lang}
                      </span>
                      <span className="col-start-3 row-start-1 text-right text-xs whitespace-nowrap text-ink/60 sm:col-start-auto sm:row-start-auto">
                        {href ? (a.live ? "live ↗" : "code ↗") : "private"}
                      </span>
                    </>
                  );
                  return (
                    <li key={a.name}>
                      {href ? (
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`group transition-all duration-200 hover:translate-x-1 hover:bg-lime ${row}`}
                        >
                          {cells}
                        </a>
                      ) : (
                        <div className={row}>{cells}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
              <a
                href={site.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-ink bg-lime px-5 font-bold text-ink transition-transform hover:scale-105"
              >
                see my public repos on GitHub ↗
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/* ---------------- Services ---------------- */

export function Services() {
  const fills = ["bg-blue", "bg-pink", "bg-lime", "bg-orange"];
  const hoverText = ["group-hover:text-white", "group-hover:text-white", "group-hover:text-ink", "group-hover:text-ink"];
  return (
    <section id="services" className="bg-dots border-y-2 border-ink bg-white py-20 md:py-28">
      <Container>
        <SectionTitle
          index="02. services"
          title={
            <>
              What I build <span className="font-display font-normal normal-case italic">for you</span>
            </>
          }
          sub="Custom code and real APIs, not templates. Fixed scope, live preview link, production-ready on launch."
        />
        <ul className="mt-14 border-t-2 border-ink">
          {services.map((s, i) => (
            <li key={s.title}>
              <Reveal y={24}>
                <div className="group relative overflow-hidden border-b-2 border-ink">
                  <div
                    className={`absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100 ${fills[i]}`}
                  />
                  <div className={`relative grid gap-3 py-8 transition-colors duration-300 md:grid-cols-[7rem_1fr_1fr] md:items-center md:gap-8 md:py-10 ${hoverText[i]}`}>
                    <span className="text-outline text-6xl leading-none font-black md:text-7xl">0{i + 1}</span>
                    <div className="min-w-0">
                      <h3 className="text-2xl leading-tight font-black tracking-tight text-balance sm:text-3xl">{s.title}</h3>
                      <p className="mt-2 font-mono text-sm font-bold opacity-70">[{s.sub}]</p>
                    </div>
                    <p className="text-base leading-relaxed opacity-80 md:text-lg">{s.body}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ---------------- Stack ---------------- */

export function Stack() {
  return (
    <section id="stack" className="relative overflow-clip py-20 md:py-28">
      <Container>
        <div className="min-w-0">
          <SectionTitle
            index="03. stack"
            title={
              <>
                Tools of <span className="text-blue">the trade</span>
              </>
            }
            sub="Next.js, React, TypeScript, Supabase, Node, Vercel, Claude API, OpenAI API, MCP, Stripe, REST APIs and webhooks."
          />
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap gap-2">
              {techStack.map((t) => (
                <span
                  key={t}
                  className="rounded-lg border-2 border-ink bg-white px-4 py-2 font-mono text-base font-bold transition-transform hover:-translate-y-1 hover:rotate-[-3deg] hover:bg-lime"
                >
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/* ---------------- Process ---------------- */

export function Process() {
  const colors = ["bg-lime", "bg-pink text-white", "bg-blue text-white", "bg-orange"];
  return (
    <section id="process" className="bg-grid border-y-2 border-ink py-20 md:py-28">
      <Container>
        <SectionTitle index="04. process" title={<>How we ship it</>} sub="Four commands. No black boxes, no surprise invoices." />
        <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => (
            <li key={step.cmd} className="min-w-0">
              <Reveal delay={i * 0.1} className="h-full">
                <div
                  className={`h-full rounded-3xl border-2 border-ink p-6 shadow-[6px_6px_0_0_#0a0a0a] transition-transform duration-300 hover:-translate-y-2 ${
                    i % 2 ? "lg:mt-10" : ""
                  } ${colors[i]}`}
                >
                  <p className="font-mono text-sm font-bold">$ npm run {step.cmd}</p>
                  <p className="mt-6 text-5xl font-black">0{i + 1}</p>
                  <h3 className="mt-2 text-2xl font-black tracking-tight">{step.title}</h3>
                  <p className="mt-2 leading-relaxed opacity-85">{step.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/* ---------------- Contact ---------------- */

export function Contact() {
  const platforms = [
    { name: "Fiverr", href: site.links.fiverr },
    { name: "Upwork", href: site.links.upwork },
    { name: "LinkedIn", href: site.links.linkedin },
    { name: "GitHub", href: site.links.github },
  ].filter((p) => p.href);
  return (
    <section id="contact" className="relative overflow-clip py-20 md:py-28">
      <Container>
        <div className="relative overflow-hidden rounded-[2.5rem] border-2 border-ink bg-white p-6 text-ink shadow-[10px_10px_0_0_#ff4fa3] sm:p-10 md:p-14">
          <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="relative z-10 min-w-0">
              <p className="font-mono text-sm font-bold text-blue">{"//"} 05. contact</p>
              <h2 className="mt-4 text-[clamp(2.6rem,8vw,6.5rem)] leading-[0.9] font-black tracking-tighter uppercase">
                Let&apos;s build <span className="inline-block -rotate-1 rounded-xl border-2 border-ink bg-lime px-2">something</span>{" "}
                <span className="font-display font-normal normal-case italic">loud.</span>
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                Tell me what you want to build, automate or fix. Timeline and budget range help. I&apos;ll reply with
                questions and next steps.
              </p>
              <a
                href={`mailto:${site.email}?subject=Project%20inquiry`}
                className="mt-8 block font-mono text-[clamp(1.1rem,3.4vw,2rem)] font-bold break-all text-ink underline decoration-pink decoration-4 underline-offset-8 transition-colors hover:text-blue"
              >
                {site.email}
              </a>
              <div className="mt-8 flex flex-wrap gap-3">
                <Btn href={`mailto:${site.email}?subject=Project%20inquiry`} variant="lime">
                  email me →
                </Btn>
                <CopyEmail email={site.email} />
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                {platforms.map((p) => (
                  <a
                    key={p.name}
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-ink bg-white px-5 font-mono text-sm font-bold text-ink transition-all hover:-translate-y-0.5 hover:bg-lime"
                  >
                    {p.name} ↗
                  </a>
                ))}
              </div>
            </div>
            <figure className="mx-auto w-full max-w-[340px] min-w-0">
              <div className="relative aspect-square overflow-hidden rounded-[2rem] border-2 border-ink shadow-[6px_6px_0_0_#c8ff2e]">
                <Image
                  src={PROFILE_PHOTO_URL}
                  alt={`Photo of ${site.name}`}
                  fill
                  sizes="340px"
                  className="object-cover object-[62%_35%]"
                />
              </div>
              <figcaption className="mt-4 text-center font-mono text-sm font-bold text-ink">
                {site.name} <span className="text-muted">· you&apos;ll work with me directly</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ---------------- Footer ---------------- */

export function Footer() {
  return (
    <footer className="border-t-2 border-ink py-10">
      <Container className="flex flex-col items-center justify-between gap-4 font-mono text-sm text-ink sm:flex-row">
        <p>
          &copy; {new Date().getFullYear()} {site.company} <span className="text-muted">· made with next.js ·{" "}
            <a
              href={githubRepoUrl(SOURCE_REPO)}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-blue decoration-2 underline-offset-4 hover:bg-lime"
            >
              source
            </a>
          </span>
        </p>
        <p>
          Built by{" "}
          <a
            href={site.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold underline decoration-pink decoration-2 underline-offset-4 hover:bg-lime"
          >
            {site.name}
          </a>
        </p>
      </Container>
    </footer>
  );
}

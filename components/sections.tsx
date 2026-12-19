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
  variant?: "primary" | "secondary";
  external?: boolean;
  label?: string;
}) {
  const v = {
    primary: "border-ink bg-ink text-white hover:bg-[#27272a]",
    secondary: "border-line bg-white text-ink hover:border-[#d4d4d8] hover:bg-paper",
  }[variant];
  return (
    <Magnetic strength={0.15}>
      <a
        href={href}
        aria-label={label}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold whitespace-nowrap shadow-soft transition-colors duration-200 ${v}`}
      >
        {children}
      </a>
    </Magnetic>
  );
}

function SectionTitle({ index, title, sub }: { index: string; title: React.ReactNode; sub?: string }) {
  return (
    <Reveal>
      <p className="font-mono text-xs font-medium tracking-wider text-slate uppercase sm:text-sm">{index}</p>
      <h2 className="mt-3 text-[clamp(2.2rem,5.5vw,4.25rem)] leading-[1] font-bold tracking-tight text-balance text-charcoal">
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
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 rounded-full border border-line bg-white/85 pr-2 pl-4 shadow-soft backdrop-blur-md">
        <a href="#top" className="flex min-w-0 items-center gap-2 text-sm font-semibold text-ink">
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-ink text-xs font-bold text-white">KS</span>
          <span className="truncate">{site.name}</span>
        </a>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3 py-2 text-sm text-muted transition-colors hover:bg-paper hover:text-ink"
            >
              <span className="mr-1 font-mono text-xs text-slate">0{i + 1}</span>
              <Scramble text={l.label} />
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full bg-ink px-4 text-sm font-semibold text-white transition-colors hover:bg-[#27272a]"
        >
          <span className="size-1.5 rounded-full bg-ok" />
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
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
          <div className="order-2 min-w-0 lg:order-1">
            <Reveal y={20}>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-muted sm:text-sm">
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5">
                  <span className="size-1.5 rounded-full bg-ok" /> Available for work
                </span>
                <span className="rounded-full border border-line bg-white px-3 py-1.5">Coding since {site.codingSince}</span>
                <span className="rounded-full border border-line bg-white px-3 py-1.5">Founder, {site.company}</span>
              </div>
            </Reveal>

            <h1 className="mt-6 font-bold tracking-tight text-charcoal">
              <span className="block overflow-hidden text-[clamp(2.75rem,8.5vw,6.25rem)] leading-[0.95]">
                <LetterReveal text="Kenneth" />
              </span>
              <span className="block overflow-hidden text-[clamp(2.75rem,8.5vw,6.25rem)] leading-[1.05]">
                <LetterReveal text="Sabangan" delay={0.25} />
                <span className="sr-only">,</span>
              </span>
              <span className="mt-4 block text-[clamp(1.35rem,3vw,2.25rem)] leading-tight font-medium text-slate">
                Full-Stack &amp; AI Developer
              </span>
            </h1>

            <Reveal delay={0.4}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted sm:text-xl">
                I ship{" "}
                <em className="font-display text-[1.25em] text-ink">custom-coded AI agents</em>, chatbots, SaaS products
                and websites, or integrate AI into your existing app. Production-ready, not prototypes.
              </p>
            </Reveal>
            <Reveal delay={0.55}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Btn href="#contact">Start a project →</Btn>
                <Btn href="#work" variant="secondary">
                  See the work ↓
                </Btn>
              </div>
            </Reveal>
            <Reveal delay={0.7} className="mt-10 max-w-2xl">
              <Terminal />
            </Reveal>
          </div>

          <div className="order-1 min-w-0 lg:order-2 lg:pt-14">
            <Reveal y={20}>
              <figure className="w-[220px] sm:w-[240px] lg:w-[280px]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-paper shadow-lift">
                  <Image
                    src={PROFILE_PHOTO_URL}
                    alt={`Photo of ${site.name}`}
                    fill
                    priority
                    sizes="(min-width: 1024px) 280px, 240px"
                    className="object-cover object-[62%_35%]"
                  />
                </div>
              </figure>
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
    <section aria-label="Tech I ship with" className="relative overflow-clip border-y border-line bg-paper py-4">
      <div className="animate-marquee flex w-max gap-8 font-mono text-sm font-medium whitespace-nowrap text-muted sm:text-base">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-8">
            {t} <span className="text-[#a1a1aa]">·</span>
          </span>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Stats ---------------- */

export function Stats() {
  return (
    <section className="pt-16 pb-8 md:pt-20">
      <Container className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <div className="h-full rounded-2xl border border-line bg-white p-5 shadow-soft sm:p-7">
              <p className="text-[clamp(2.2rem,5vw,3.5rem)] leading-none font-bold tracking-tight text-charcoal">
                <CountUp to={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm text-muted">{s.label}</p>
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
    <Tilt className="group h-full rounded-2xl border border-line bg-white shadow-soft transition-shadow duration-300 hover:shadow-lift">
      <article className="flex h-full flex-col overflow-hidden rounded-[calc(1rem-1px)]">
        <div className="flex items-center gap-2 border-b border-line bg-paper px-4 py-2.5">
          <span className="size-2.5 shrink-0 rounded-full bg-[#d4d4d8]" />
          <span className="size-2.5 shrink-0 rounded-full bg-[#d4d4d8]" />
          <span className="size-2.5 shrink-0 rounded-full bg-[#d4d4d8]" />
          <span className="ml-2 min-w-0 rounded-full bg-white px-3 py-0.5 font-mono text-[11px] leading-snug break-all text-muted ring-1 ring-line sm:text-xs">
            {p.live}
          </span>
        </div>
        <a
          href={`https://${p.live}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${p.name} live`}
          className={`relative block overflow-hidden border-b border-line bg-paper ${big ? "aspect-[16/9]" : "aspect-[16/10]"}`}
        >
          <Image
            src={p.image}
            alt={`Screenshot of ${p.name}`}
            fill
            sizes={big ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          <span className="absolute top-3 right-3 grid size-12 translate-y-2 scale-75 place-items-center rounded-full border border-line bg-white font-semibold text-ink shadow-soft opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100">
            ↗
          </span>
        </a>
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-line bg-paper px-3 py-0.5 text-xs font-medium text-ink">
              {p.kind}
            </span>
            {p.demo ? (
              <span className="rounded-full border border-dashed border-[#d4d4d8] bg-white px-3 py-0.5 text-xs font-medium text-muted">
                demo · sample data
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-0.5 text-xs font-medium text-ink">
                <span className="size-1.5 rounded-full bg-ok" /> Real product
              </span>
            )}
            {p.repo ? null : (
              <span className="rounded-full border border-line bg-paper px-3 py-0.5 text-xs font-medium text-muted">
                🔒 Private build
              </span>
            )}
          </div>
          <h3 className={`mt-3 leading-tight font-bold tracking-tight text-charcoal ${big ? "text-3xl sm:text-4xl" : "text-2xl"}`}>
            {p.name}
          </h3>
          <p className="mt-2 flex-1 leading-relaxed text-muted">{p.pitch}</p>
          <p className="mt-4 font-mono text-xs text-slate">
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
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full border border-ink bg-ink px-4 text-sm font-semibold text-white transition-colors hover:bg-[#27272a]"
            >
              live ↗
            </a>
            {p.repo ? (
              <a
                href={githubRepoUrl(p.repo)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${p.name} source code on GitHub`}
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full border border-line bg-white px-4 text-sm font-semibold text-ink transition-colors hover:border-[#d4d4d8] hover:bg-paper"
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
          index="01 · Products"
          title={
            <>
              Real products, <span className="font-display font-normal italic">shipped</span> &amp; live
            </>
          }
          sub="Apps I designed, built and launched myself. The code is private, but the live sites are open to try."
        />
        <ProjectGrid items={products}>
          <Reveal delay={0.16} className="min-w-0">
            <a
              href="#contact"
              className="group flex h-full min-h-80 flex-col justify-between overflow-hidden rounded-2xl border border-dashed border-[#d4d4d8] bg-paper p-6 text-ink transition-colors duration-300 hover:border-[#a1a1aa] hover:bg-white"
            >
              <span className="font-mono text-xs font-medium tracking-wider text-slate uppercase">Next up</span>
              <span className="text-3xl leading-tight font-bold tracking-tight text-charcoal sm:text-4xl">
                Your project <span className="inline-block transition-transform duration-300 group-hover:translate-x-2">→</span>
              </span>
              <span className="text-sm text-muted">One slot open. Let&apos;s ship it.</span>
            </a>
          </Reveal>
        </ProjectGrid>

        <div id="demos" className="mt-28 scroll-mt-24">
          <SectionTitle
            index="01b · Demo builds"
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
  TypeScript: "#475569",
  JavaScript: "#a1a1aa",
  Python: "#71717a",
  Vue: "#d4d4d8",
};

export function Archive() {
  const row =
    "grid grid-cols-[auto_1fr_auto] items-baseline gap-x-3 gap-y-1 rounded-lg px-2 py-3 sm:grid-cols-[3.5rem_14rem_1fr_7rem_6.5rem]";
  return (
    <section aria-labelledby="archive-title" className="pb-20 md:pb-28">
      <Container>
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-line bg-white text-ink shadow-soft">
            <div className="flex items-center gap-2 border-b border-line bg-paper px-5 py-3">
              <span className="size-2.5 shrink-0 rounded-full bg-[#d4d4d8]" />
              <span className="size-2.5 shrink-0 rounded-full bg-[#d4d4d8]" />
              <span className="size-2.5 shrink-0 rounded-full bg-[#d4d4d8]" />
              <h3 id="archive-title" className="ml-2 min-w-0 font-mono text-sm leading-snug break-words text-muted">
                ~/github/{site.links.github.split("/").pop()} — more side quests
              </h3>
            </div>
            <div className="p-4 font-mono text-sm sm:p-6">
              <p className="mb-4 text-muted">
                <span className="font-bold text-slate">➜</span> ls ./experiments --sort=fun
              </p>
              <ul className="divide-y divide-line">
                {archive.map((a) => {
                  const href = a.live ? `https://${a.live}` : a.repo ? githubRepoUrl(a.repo) : null;
                  const cells = (
                    <>
                      <span className="text-ink/50">{a.year}</span>
                      <span className="min-w-0 font-semibold break-all text-slate-deep group-hover:text-charcoal">{a.name}</span>
                      <span className="col-span-3 row-start-2 text-ink/75 sm:col-span-1 sm:row-start-auto">{a.note}</span>
                      <span className="hidden items-center gap-2 text-xs text-ink/60 sm:flex">
                        <span className="size-2.5 shrink-0 rounded-full" style={{ background: LANG_COLOR[a.lang] ?? "#a1a1aa" }} />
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
                          className={`group transition-all duration-200 hover:translate-x-1 hover:bg-paper ${row}`}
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
                className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-white px-5 font-medium text-ink shadow-soft transition-colors hover:border-[#d4d4d8] hover:bg-paper"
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
  return (
    <section id="services" className="border-y border-line bg-paper py-20 md:py-28">
      <Container>
        <SectionTitle
          index="02 · Services"
          title={
            <>
              What I build <span className="font-display font-normal normal-case italic">for you</span>
            </>
          }
          sub="Custom code and real APIs, not templates. Fixed scope, live preview link, production-ready on launch."
        />
        <ul className="mt-14 border-t border-line">
          {services.map((s, i) => (
            <li key={s.title}>
              <Reveal y={24}>
                <div className="group relative border-b border-line transition-colors duration-300 hover:bg-white">
                  <div className="relative grid gap-3 py-8 md:grid-cols-[5rem_1fr_1fr] md:items-center md:gap-8 md:px-4 md:py-10">
                    <span className="font-mono text-sm font-medium text-slate">0{i + 1}</span>
                    <div className="min-w-0">
                      <h3 className="text-2xl leading-tight font-bold tracking-tight text-balance text-charcoal sm:text-3xl">{s.title}</h3>
                      <p className="mt-2 font-mono text-sm text-slate">{s.sub}</p>
                    </div>
                    <p className="text-base leading-relaxed text-muted md:text-lg">{s.body}</p>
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
            index="03 · Stack"
            title={
              <>
                Tools of <span className="font-display font-normal italic">the trade</span>
              </>
            }
            sub="Next.js, React, TypeScript, Supabase, Node, Vercel, Claude API, OpenAI API, MCP, Stripe, REST APIs and webhooks."
          />
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap gap-2">
              {techStack.map((t) => (
                <span
                  key={t}
                  className="rounded-lg border border-line bg-white px-4 py-2 font-mono text-sm font-medium text-ink shadow-soft transition-colors hover:border-[#d4d4d8] hover:bg-paper sm:text-base"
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
  return (
    <section id="process" className="border-y border-line bg-paper py-20 md:py-28">
      <Container>
        <SectionTitle index="04 · Process" title={<>How we ship it</>} sub="Four commands. No black boxes, no surprise invoices." />
        <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => (
            <li key={step.cmd} className="min-w-0">
              <Reveal delay={i * 0.1} className="h-full">
                <div
                  className="h-full rounded-2xl border border-line bg-white p-6 shadow-soft transition-shadow duration-300 hover:shadow-lift"
                >
                  <p className="font-mono text-sm text-slate">$ npm run {step.cmd}</p>
                  <p className="mt-6 text-4xl font-bold tracking-tight text-[#a1a1aa]">0{i + 1}</p>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight text-charcoal">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{step.body}</p>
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
        <div className="relative overflow-hidden rounded-3xl border border-line bg-white p-6 text-ink shadow-lift sm:p-10 md:p-14">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
            <div className="relative z-10 min-w-0">
              <p className="font-mono text-xs font-medium tracking-wider text-slate uppercase sm:text-sm">05 · Contact</p>
              <h2 className="mt-4 text-[clamp(2.4rem,6vw,4.5rem)] leading-[1] font-bold tracking-tight text-balance text-charcoal">
                Let&apos;s build something <span className="font-display font-normal italic">great.</span>
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                Tell me what you want to build, automate or fix. Timeline and budget range help. I&apos;ll reply with
                questions and next steps.
              </p>
              <a
                href={`mailto:${site.email}?subject=Project%20inquiry`}
                className="mt-8 block font-mono text-[clamp(1.05rem,2.6vw,1.6rem)] font-medium break-all text-ink underline decoration-[#d4d4d8] decoration-1 underline-offset-8 transition-colors hover:text-slate hover:decoration-slate"
              >
                {site.email}
              </a>
              <div className="mt-8 flex flex-wrap gap-3">
                <Btn href={`mailto:${site.email}?subject=Project%20inquiry`}>
                  Email me →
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
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-white px-5 text-sm font-medium text-ink transition-colors hover:border-[#d4d4d8] hover:bg-paper"
                  >
                    {p.name} ↗
                  </a>
                ))}
              </div>
            </div>
            <figure className="w-[180px] min-w-0 sm:w-[200px] lg:w-[220px]">
              <div className="relative aspect-square overflow-hidden rounded-2xl border border-line bg-paper shadow-soft">
                <Image
                  src={PROFILE_PHOTO_URL}
                  alt={`Photo of ${site.name}`}
                  fill
                  sizes="220px"
                  className="object-cover object-[62%_35%]"
                />
              </div>
              <figcaption className="mt-3 text-sm">
                <span className="font-semibold text-ink">{site.name}</span>
                <span className="block text-muted">You&apos;ll work with me directly.</span>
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
    <footer className="border-t border-line bg-paper py-10">
      <Container className="flex flex-col items-center justify-between gap-4 text-sm text-ink sm:flex-row">
        <p>
          &copy; {new Date().getFullYear()} {site.company} <span className="text-muted">· made with next.js ·{" "}
            <a
              href={githubRepoUrl(SOURCE_REPO)}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[#d4d4d8] underline-offset-4 hover:text-ink hover:decoration-ink"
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
            className="font-semibold underline decoration-[#d4d4d8] underline-offset-4 hover:decoration-ink"
          >
            {site.name}
          </a>
        </p>
      </Container>
    </footer>
  );
}

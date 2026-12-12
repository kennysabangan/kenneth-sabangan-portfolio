import Image from "next/image";
import {
  PROFILE_PHOTO_URL,
  demos,
  githubRepoUrl,
  navLinks,
  processSteps,
  services,
  site,
  techStack,
} from "@/config/site";
import {
  ArrowIcon,
  Button,
  CheckIcon,
  CodeIcon,
  Container,
  ExternalIcon,
  SectionHeading,
} from "./ui";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-white/85 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
        <a href="#top" className="flex min-w-0 items-center gap-2.5 font-semibold tracking-tight text-ink">
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-ink text-xs font-bold text-white">
            KS
          </span>
          <span className="truncate">{site.name}</span>
        </a>
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-muted transition-colors hover:bg-soft hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <Button href="#hire" className="shrink-0 px-4">
          Hire me
        </Button>
      </Container>
    </header>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(60%_60%_at_70%_0%,#eef2ff_0%,rgba(255,255,255,0)_70%)]"
      />
      <Container className="relative grid items-center gap-12 pt-12 pb-20 sm:pt-16 md:grid-cols-[1.15fr_0.85fr] md:gap-10 md:pt-24 md:pb-28">
        <div className="min-w-0">
          <p className="inline-flex max-w-full items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-medium text-muted shadow-sm sm:text-sm">
            <span className="size-2 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
            <span className="truncate">Available for new projects</span>
          </p>
          <h1 className="mt-6 font-semibold tracking-tight text-ink">
            <span className="block text-[2.6rem] leading-[1.05] sm:text-6xl md:text-[3.25rem] lg:text-[4rem]">
              {site.name}
              <span className="sr-only">,</span>
            </span>
            <span className="mt-3 block text-2xl leading-tight text-brand sm:text-3xl md:text-[2.1rem]">
              {site.role}
            </span>
          </h1>
          <p className="mt-4 text-base font-medium text-pretty text-muted sm:text-lg">
            Founder of {site.company} &middot;{" "}
            <span className="whitespace-nowrap">{site.yearsCoding}</span>
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted">
            I build{" "}
            <em className="font-display text-[1.2em] text-ink italic">custom-coded AI agents</em>, chatbots, websites
            and SaaS MVPs, or integrate AI into your existing app, and ship them production-ready.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="#hire">
              Hire me for your project <ArrowIcon />
            </Button>
            <Button href="#demos" variant="secondary">
              See live demos
            </Button>
          </div>
          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6">
            {[
              ["6+", "years coding"],
              ["5", "demo projects"],
              ["4", "core services"],
            ].map(([value, label]) => (
              <div key={label} className="min-w-0">
                <dt className="sr-only">{label}</dt>
                <dd className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{value}</dd>
                <dd className="mt-1 text-xs leading-snug text-muted sm:text-sm">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-[20rem] sm:max-w-sm md:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-soft shadow-2xl shadow-slate-900/10">
            <Image
              src={PROFILE_PHOTO_URL}
              alt={`Portrait of ${site.name}`}
              fill
              priority
              sizes="(min-width: 768px) 40vw, 90vw"
              className="object-cover"
              unoptimized
            />
            <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/60 bg-white/90 p-4 shadow-lg backdrop-blur sm:inset-x-4 sm:bottom-4">
              <p className="text-sm font-semibold text-ink">{site.yearsCoding}</p>
              <p className="mt-0.5 text-xs leading-snug text-muted sm:text-sm">
                Building for the web since {site.codingSince}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="bg-soft py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="Services"
          title="What I can build for your business"
          intro="Custom code and real APIs, not templates. Every project ships production-ready, with a live preview link and a clear fixed scope."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {services.map((s) => (
            <article
              key={s.title}
              className="flex min-w-0 flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-sm"
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src={s.image}
                  alt={s.imageAlt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl leading-snug font-semibold tracking-tight text-balance text-ink">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{s.pitch}</p>
                <ul className="mt-5 space-y-2.5 text-sm text-ink">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-2.5">
                      <CheckIcon className="mt-0.5 size-4 shrink-0 text-brand" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Demos() {
  return (
    <section id="demos" className="py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="Featured demos"
          title="Production-ready demos you can click through"
          intro="Each project uses fictional sample businesses and data, so you can try the real thing before we talk."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {demos.map((d) => (
            <article
              key={d.repo}
              className="group flex min-w-0 flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-sm transition-shadow hover:shadow-xl hover:shadow-slate-900/5"
            >
              {/* Screenshot slot: swap `image` in config/site.ts for a real screenshot */}
              <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-soft">
                <Image
                  src={d.image}
                  alt={d.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap gap-1.5">
                  {d.tags.map((t) => (
                    <span key={t} className="rounded-full bg-brand-soft px-2.5 py-1 text-xs font-medium text-brand-dark">
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink">{d.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{d.pitch}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <Button href={`https://${d.liveUrl}`} external className="flex-1" ariaLabel={`Live demo of ${d.name}`}>
                    Live demo <ExternalIcon />
                  </Button>
                  <Button
                    href={githubRepoUrl(d.repo)}
                    external
                    variant="secondary"
                    className="flex-1"
                    ariaLabel={`Source code for ${d.name} on GitHub`}
                  >
                    <CodeIcon /> Code
                  </Button>
                </div>
              </div>
            </article>
          ))}
          <div className="flex min-w-0 flex-col justify-between rounded-3xl border border-dashed border-slate-300 bg-soft p-6 sm:col-span-2 lg:col-span-1">
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-ink">Need something custom?</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                These demos are starting points. Tell me about your workflow and I&apos;ll scope a build around it.
              </p>
            </div>
            <div className="mt-6">
              <Button href="#contact" variant="secondary">
                Start a conversation <ArrowIcon />
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Stack() {
  return (
    <section id="stack" className="border-y border-line bg-soft py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="Tech stack"
          title="Modern, production-ready tools"
          intro="A proven stack for custom-coded apps and AI integrations that are fast, secure and easy for your team to maintain."
        />
        <ul className="mt-10 flex flex-wrap gap-2.5">
          {techStack.map((t) => (
            <li
              key={t}
              className="rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-ink shadow-sm sm:text-base"
            >
              {t}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" className="py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="min-w-0">
          <SectionHeading
            eyebrow="Process"
            title="A simple, transparent way to work"
            intro="You always know what's being built, when it ships and what it costs."
          />
          <div className="relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-3xl border border-line lg:block">
            <Image
              src="/images/workspace.webp"
              alt="Developer desk with a laptop showing code"
              fill
              sizes="40vw"
              className="object-cover"
            />
          </div>
        </div>
        <ol className="grid min-w-0 gap-4 sm:grid-cols-2">
          {processSteps.map((step, i) => (
            <li key={step.title} className="min-w-0 rounded-3xl border border-line bg-white p-6 shadow-sm">
              <span className="font-mono text-sm font-medium text-brand">0{i + 1}</span>
              <h3 className="mt-3 text-xl font-semibold tracking-tight text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

function PlatformCard({
  name,
  blurb,
  href,
  cta,
}: {
  name: string;
  blurb: string;
  href: string;
  cta: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex min-w-0 flex-col justify-between rounded-3xl border border-white/15 bg-white/[0.06] p-6 transition-colors hover:border-white/30 hover:bg-white/10"
    >
      <div>
        <h3 className="text-lg font-semibold text-white">{name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">{blurb}</p>
      </div>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white">
        {cta}
        <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
      </span>
    </a>
  );
}

export function Hire() {
  const platforms = [
    {
      name: "Fiverr",
      blurb: "Fixed-price packages for chatbots, automations, websites and dashboards.",
      href: site.links.fiverr,
      cta: "View Fiverr gigs",
    },
    {
      name: "Upwork",
      blurb: "Hourly or milestone contracts with Upwork's payment protection.",
      href: site.links.upwork,
      cta: "Hire on Upwork",
    },
    {
      name: "LinkedIn",
      blurb: "Connect, check my background and send a message directly.",
      href: site.links.linkedin,
      cta: "Connect on LinkedIn",
    },
  ].filter((p) => p.href);

  return (
    <section id="hire" className="px-3 sm:px-5">
      <div className="relative mx-auto max-w-[88rem] overflow-hidden rounded-[2rem] bg-ink">
        <Image
          src="/images/hire.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-15"
        />
        <Container className="relative py-16 md:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-blue-300 uppercase">Hire me</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl md:text-[2.75rem] md:leading-[1.1]">
              Ready to automate the busywork and grow faster?
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-pretty text-slate-300">
              Work with me on the platform you already trust. Same quality, clear communication and on-time delivery
              wherever you hire.
            </p>
          </div>
          <div className={`mt-10 grid gap-4 ${platforms.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
            {platforms.map((p) => (
              <PlatformCard key={p.name} {...p} />
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28">
      <Container>
        <div className="grid gap-10 rounded-[2rem] border border-line bg-soft p-6 sm:p-10 md:grid-cols-[1.2fr_0.8fr] md:items-center md:p-14">
          <div className="min-w-0">
            <SectionHeading
              eyebrow="Contact"
              title="Tell me about your project"
              intro="Share what you want to build or automate, your timeline and budget range. I'll reply with questions and next steps."
            />
          </div>
          <div className="min-w-0 rounded-3xl border border-line bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-muted">Email</p>
            <a
              href={`mailto:${site.email}`}
              className="mt-1 block text-lg font-semibold break-all text-ink underline decoration-line underline-offset-4 hover:decoration-brand sm:text-xl"
            >
              {site.email}
            </a>
            <Button href={`mailto:${site.email}?subject=Project%20inquiry`} className="mt-6 w-full">
              Email me about a project <ArrowIcon />
            </Button>
            <p className="mt-4 text-center text-xs text-muted">Prefer a platform? See the options above.</p>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <Container className="flex flex-col items-center justify-between gap-4 text-sm text-muted sm:flex-row">
        <p>
          &copy; {new Date().getFullYear()} {site.company}
        </p>
        <p>
          Built by{" "}
          <a
            href={site.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-brand"
          >
            {site.name}
          </a>
        </p>
      </Container>
    </footer>
  );
}

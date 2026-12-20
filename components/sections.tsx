import Image from "next/image";
import type { ReactNode } from "react";
import {
  PROFILE_PHOTO_URL,
  SOURCE_REPO,
  archive,
  githubRepoUrl,
  navLinks,
  projects,
  services,
  site,
  techStack,
  type Project,
} from "@/config/site";
import { NavLinks } from "./nav-links";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1232px] px-6 ${className}`}>{children}</div>;
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="font-mono text-[13px] tracking-wide text-muted">{children}</p>;
}

const btnBase =
  "inline-flex items-center justify-center gap-1.5 rounded-[6px] px-5 py-2.5 text-[15px] font-medium leading-6 transition-colors";
const btnPrimary = `${btnBase} bg-ochre text-paper hover:bg-ochre-deep`;
const btnSecondary = `${btnBase} border border-edge bg-chip text-ink hover:bg-stone`;

function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-[6px] border border-line bg-chip px-2.5 py-1 font-mono text-xs text-ink">
      {children}
    </span>
  );
}

function LiveDot() {
  return <span aria-hidden className="inline-block size-2 shrink-0 rounded-full bg-live" />;
}

/* ---------------- Header ---------------- */

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <a href="#top" className="flex min-w-0 items-center gap-3" aria-label={`${site.name}, back to top`}>
          <Image
            src={PROFILE_PHOTO_URL}
            alt=""
            width={40}
            height={40}
            preload
            sizes="40px"
            className="size-10 shrink-0 rounded-full border border-line object-cover"
          />
          <span className="truncate font-mono text-sm font-medium text-ink">kenneth-sabangan</span>
        </a>
        <div className="flex items-center gap-8">
          <nav aria-label="Primary" className="hidden md:block">
            <NavLinks links={navLinks} />
          </nav>
          <a
            href="#contact"
            className="shrink-0 rounded-full border border-line bg-chip px-4 py-1.5 text-sm font-medium text-ink transition-colors hover:border-edge"
          >
            Start a project
          </a>
        </div>
      </Container>
      <nav aria-label="Primary mobile" className="border-t border-line md:hidden">
        <Container className="py-2.5">
          <NavLinks links={navLinks} />
        </Container>
      </nav>
    </header>
  );
}

/* ---------------- Hero ---------------- */

export function Hero() {
  return (
    <section id="top">
      <Container className="pt-14 pb-12">
        <Eyebrow>~/kenneth-sabangan · full-stack &amp; ai developer</Eyebrow>
        <h1 className="mt-5 max-w-4xl font-serif text-[34px] leading-[40px] font-normal tracking-[-0.02em] text-ink md:text-[48px] md:leading-[53px] md:tracking-[-0.025em]">
          Kenneth Sabangan — full-stack products and AI systems, from problem to production
        </h1>
        <p className="mt-6 max-w-3xl text-[18px] leading-7 text-muted md:text-[20px] md:leading-[30px]">
          I&apos;m the founder of {site.company} and have been coding since {site.codingSince}. I build
          custom-coded AI agents, customer support chatbots, SaaS MVPs, and fast, conversion-focused
          websites and funnels: production software that you own, not a template you rent.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href="#contact" className={btnPrimary}>
            Start a project <span aria-hidden>→</span>
          </a>
          <a href="#work" className={btnSecondary}>
            View work <span aria-hidden>↓</span>
          </a>
          <span className="ml-1 inline-flex items-center gap-2 font-mono text-[13px] text-live">
            <LiveDot /> Available for work
          </span>
        </div>
      </Container>
    </section>
  );
}

/* ---------------- Work ---------------- */

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const liveUrl = `https://${project.live}`;
  const host = project.live.replace(/\/$/, "");
  return (
    <article className="rounded-[12px] border border-line bg-stone p-6 md:p-8">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-6">
          <span className="inline-flex rounded-[6px] border border-line bg-chip px-2.5 py-1 font-mono text-[11px] tracking-wider text-muted">
            {project.category}
          </span>
          <h3 className="mt-4 font-serif text-[30px] leading-[36px] font-normal tracking-[-0.015em] text-ink md:text-[36px] md:leading-[42px]">
            {project.name}
          </h3>
          <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[13px] text-muted">
            <span className="inline-flex min-w-0 items-center gap-2">
              <LiveDot />
              <span className="text-live">Live</span>
              <span aria-hidden>·</span>
              <span className="break-all">{host}</span>
            </span>
            {!project.repo && (
              <span className="inline-flex items-center gap-1.5">
                <span aria-hidden>🔒</span> Private build
              </span>
            )}
            {project.demo && <span>Demo · sample data</span>}
          </p>
          <p className="mt-4 text-[15px] leading-6 text-muted md:text-base md:leading-[26px]">{project.pitch}</p>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech used">
            {project.tags.map((t) => (
              <li key={t}>
                <Chip>{t}</Chip>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={liveUrl} {...ext} className={btnPrimary}>
              {project.cta} <span aria-hidden>↗</span>
            </a>
            {project.repo && (
              <a href={githubRepoUrl(project.repo)} {...ext} className={btnSecondary}>
                View code <span aria-hidden>↗</span>
              </a>
            )}
          </div>
        </div>
        <div className="min-w-0 lg:col-span-6">
          <a
            href={liveUrl}
            {...ext}
            aria-label={`Open ${project.name} (${host})`}
            className="relative block aspect-[16/10] overflow-hidden rounded-[8px] border border-edge/50 bg-paper shadow-sm"
          >
            <Image
              src={project.image}
              alt={`Screenshot of ${project.name}`}
              fill
              loading={index === 0 ? "eager" : "lazy"}
              sizes="(min-width: 1232px) 560px, (min-width: 1024px) 46vw, 92vw"
              className="object-cover object-top"
            />
          </a>
        </div>
      </div>
    </article>
  );
}

export function Work() {
  return (
    <section id="work" className="border-t border-line">
      <Container className="py-16 md:py-20">
        <Eyebrow>~/work</Eyebrow>
        <h2 className="mt-3 font-serif text-[30px] leading-[36px] tracking-[-0.02em] text-ink md:text-[40px] md:leading-[46px]">
          Selected work
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-[26px] text-muted">
          Real products first, then live demo builds you can click through. Private products link to
          the live site only; public builds include the code.
        </p>
        <div className="mt-10 space-y-10 md:space-y-12">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ---------------- Services ---------------- */

export function Services() {
  return (
    <section id="services" className="border-t border-line">
      <Container className="py-16 md:py-20">
        <Eyebrow>~/services</Eyebrow>
        <h2 className="mt-3 font-serif text-[30px] leading-[36px] tracking-[-0.02em] text-ink md:text-[40px] md:leading-[46px]">
          What I build for clients
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          {services.map((s, i) => (
            <article key={s.title} className="rounded-[12px] border border-line bg-chip p-6 md:p-7">
              <p className="font-mono text-xs tracking-wider text-muted uppercase">
                {String(i + 1).padStart(2, "0")} · {s.sub}
              </p>
              <h3 className="mt-3 font-serif text-[24px] leading-[30px] tracking-[-0.01em] text-ink">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-6 text-muted">{s.body}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ---------------- Stack + side projects ---------------- */

export function Stack() {
  return (
    <section id="stack" className="border-t border-line">
      <Container className="py-16 md:py-20">
        <Eyebrow>~/stack</Eyebrow>
        <h2 className="mt-3 font-serif text-[30px] leading-[36px] tracking-[-0.02em] text-ink md:text-[40px] md:leading-[46px]">
          Tools I ship with
        </h2>
        <ul className="mt-8 flex flex-wrap gap-2" aria-label="Tech stack">
          {techStack.map((t) => (
            <li key={t}>
              <Chip>{t}</Chip>
            </li>
          ))}
        </ul>

        <h3 className="mt-14 font-serif text-[24px] leading-[30px] tracking-[-0.01em] text-ink">Side projects</h3>
        <p className="mt-2 text-[15px] leading-6 text-muted">
          Experiments and earlier builds. Private ones are listed without a link.
        </p>
        <ul className="mt-6 overflow-hidden rounded-[12px] border border-line bg-stone">
          {archive.map((a) => {
            const href = a.repo ? githubRepoUrl(a.repo) : a.live ? `https://${a.live}` : undefined;
            return (
              <li
                key={a.name}
                className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1 border-b border-line px-5 py-4 last:border-b-0 sm:grid-cols-[200px_1fr_auto] md:px-6"
              >
                <span className="min-w-0 font-mono text-sm font-medium break-all text-ink">{a.name}</span>
                <span className="text-right font-mono text-xs text-muted sm:order-3">
                  {href ? (
                    <a href={href} {...ext} className="text-ink underline decoration-edge underline-offset-4 hover:decoration-ochre">
                      {a.repo ? "code" : "live"} ↗
                    </a>
                  ) : (
                    <span className="rounded-[6px] border border-line bg-chip px-2 py-0.5">private</span>
                  )}
                </span>
                <span className="col-span-2 text-[15px] leading-6 text-muted sm:order-2 sm:col-span-1">
                  {a.note} <span className="font-mono text-xs whitespace-nowrap">· {a.lang} · {a.year}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

/* ---------------- Contact + footer ---------------- */

const contactLinks = [
  { label: "Upwork", href: site.links.upwork },
  { label: "Fiverr", href: site.links.fiverr },
  { label: "GitHub", href: site.links.github },
  { label: "LinkedIn", href: site.links.linkedin },
].filter((l) => l.href);

export function Contact() {
  return (
    <section id="contact" className="border-t border-line">
      <Container className="py-16 md:py-20">
        <div className="rounded-[12px] border border-line bg-stone p-8 md:p-10">
          <div className="flex flex-col gap-8 md:flex-row md:items-start">
            <Image
              src={PROFILE_PHOTO_URL}
              alt={`Photo of ${site.name}`}
              width={88}
              height={88}
              sizes="88px"
              className="size-[88px] shrink-0 rounded-full border border-line object-cover"
            />
            <div className="min-w-0">
              <Eyebrow>~/contact</Eyebrow>
              <h2 className="mt-3 font-serif text-[30px] leading-[36px] tracking-[-0.02em] text-ink md:text-[40px] md:leading-[46px]">
                Have a project in mind? Let&apos;s build it.
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-[26px] text-muted">
                Tell me what you&apos;re trying to ship. You&apos;ll work with me directly, and you&apos;ll get
                scope, timeline and a fixed quote after a short call.
              </p>
              <a
                href={`mailto:${site.email}`}
                className="mt-6 inline-block font-serif text-[24px] text-ink underline decoration-edge decoration-1 underline-offset-[6px] hover:decoration-ochre md:text-[28px]"
              >
                {site.email}
              </a>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={`mailto:${site.email}`} className={btnPrimary}>
                  Start a project <span aria-hidden>→</span>
                </a>
                {contactLinks.map((l) => (
                  <a key={l.label} href={l.href} {...ext} className={btnSecondary}>
                    {l.label} <span aria-hidden>↗</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col gap-2 py-8 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name} · {site.company}
        </p>
        <p>
          built with next.js ·{" "}
          <a
            href={githubRepoUrl(SOURCE_REPO)}
            {...ext}
            className="text-ink underline decoration-edge underline-offset-4 hover:decoration-ochre"
          >
            source ↗
          </a>
        </p>
      </Container>
    </footer>
  );
}

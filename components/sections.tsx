import { ExternalLink, LockKeyhole } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  PROFILE_PHOTO_URL,
  archive,
  getProject,
  githubRepoUrl,
  navLinks,
  proofPoints,
  services,
  site,
  techStack,
} from "@/config/site";
import { CopyButton } from "./copy-button";
import { StartProject } from "./inquiry";
import { Container, SectionHeading, Tag, buttonPrimary, buttonSecondary, externalLink, icon } from "./ui";
import { WorkGrid } from "./work-grid";

export function Hero() {
  const featured = getProject("orbitra")!;
  return (
    <section>
      <Container className="grid items-center gap-10 pt-12 pb-10 md:pt-16 md:pb-14 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        <div>
          <h1 className="text-[36px] leading-[42px] font-semibold tracking-[-0.03em] sm:text-[44px] sm:leading-[50px] lg:text-[48px] lg:leading-[54px]">
            AI agents, SaaS products and websites that do real work
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-secondary md:text-[17px]">
            I&apos;m a full-stack and AI developer. I design, build and launch custom software for growing businesses,
            and you work with me directly from the first call to handover.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <StartProject />
            <Link href="/#work" className={buttonSecondary}>
              View work
            </Link>
          </div>
          <p className="mt-5 flex items-center gap-2 text-sm text-secondary">
            <span aria-hidden className="size-2 rounded-full bg-available" />
            Available for projects
          </p>
        </div>
        <figure className="min-w-0">
          <Link
            href={`/work/${featured.slug}`}
            aria-label={`${featured.name} case study`}
            className="relative block aspect-[16/10] overflow-hidden rounded-lg border border-line bg-surface"
          >
            <Image
              src={featured.image}
              alt={featured.imageAlt}
              fill
              preload
              sizes="(min-width: 1200px) 560px, (min-width: 1024px) 48vw, 100vw"
              className="object-cover object-top"
            />
          </Link>
          <figcaption className="mt-3 text-sm text-muted">{featured.name}, a revenue dashboard you can try live.</figcaption>
        </figure>
      </Container>
      <Container>
        <dl className="grid grid-cols-2 border-t border-line md:grid-cols-4">
          {proofPoints.map((p) => (
            <div key={p.label} className="flex flex-col-reverse justify-end py-5">
              <dt className="text-sm text-secondary">{p.label}</dt>
              <dd className="text-xl leading-7 font-semibold tracking-[-0.015em] tabular-nums">{p.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

export function Work() {
  return (
    <section id="work" className="border-t border-line">
      <Container className="py-14 md:py-20">
        <SectionHeading title="Selected work">
          Every project opens in your browser. Products link to their own sites, and demos run on sample data so you can click through them safely.
        </SectionHeading>
        <WorkGrid />
      </Container>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="border-t border-line bg-surface">
      <Container className="py-14 md:py-20">
        <SectionHeading title="Services">
          You get a written scope, a timeline and a fixed quote before work starts.
        </SectionHeading>
        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2">
          {services.map((s) => (
            <div key={s.title} className="bg-canvas p-6 md:p-8">
              <h3 className="text-lg leading-7 font-semibold tracking-[-0.01em]">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-6 text-secondary">{s.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Stack() {
  return (
    <section id="stack" className="border-t border-line">
      <Container className="py-14 md:py-20">
        <SectionHeading title="Stack">
          Widely used tools, so another developer can take over the code whenever you need.
        </SectionHeading>
        <dl className="mt-8 border-t border-line">
          {techStack.map((g) => (
            <div key={g.group} className="grid gap-3 border-b border-line py-4 sm:grid-cols-[220px_1fr] sm:items-center">
              <dt className="text-sm font-medium">{g.group}</dt>
              <dd className="flex flex-wrap gap-1.5">
                {g.items.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </dd>
            </div>
          ))}
        </dl>

        <h3 className="mt-14 text-xl leading-7 font-semibold tracking-[-0.015em]">Side projects</h3>
        <table className="mt-5 w-full table-fixed border-t border-line text-left text-sm">
          <thead className="text-secondary">
            <tr className="border-b border-line">
              <th scope="col" className="py-3 pr-4 font-medium md:w-[220px]">Project</th>
              <th scope="col" className="hidden py-3 pr-4 font-medium md:table-cell">Description</th>
              <th scope="col" className="hidden w-32 py-3 pr-4 font-medium md:table-cell">Language</th>
              <th scope="col" className="w-14 py-3 pr-4 font-medium">Year</th>
              <th scope="col" className="w-24 py-3 text-right font-medium">Access</th>
            </tr>
          </thead>
          <tbody>
            {archive.map((a) => {
              const href = a.repo ? githubRepoUrl(a.repo) : a.live && `https://${a.live}`;
              const label = a.repo ? "Code" : "Live";
              return (
                <tr key={a.name} className="border-b border-line">
                  <th scope="row" className="py-3 pr-4 font-medium">
                    {a.name}
                    <span className="mt-0.5 block text-[13px] leading-5 font-normal text-secondary md:hidden">{a.note}</span>
                  </th>
                  <td className="hidden py-3 pr-4 text-secondary md:table-cell">{a.note}</td>
                  <td className="hidden py-3 pr-4 text-secondary md:table-cell">{a.lang}</td>
                  <td className="py-3 pr-4 text-secondary tabular-nums">{a.year}</td>
                  <td className="py-0 text-right">
                    {href ? (
                      <a
                        href={href}
                        {...externalLink}
                        aria-label={`${label}: ${a.name} (opens in a new tab)`}
                        className="inline-flex h-11 items-center gap-1.5 font-medium underline-offset-4 hover:underline"
                      >
                        {label}
                        <ExternalLink {...icon} />
                      </a>
                    ) : (
                      <span className="inline-flex h-11 items-center gap-1.5 text-muted">
                        Private
                        <LockKeyhole {...icon} />
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Container>
    </section>
  );
}

const profiles = [
  { label: "Upwork", href: site.links.upwork },
  { label: "Fiverr", href: site.links.fiverr },
  { label: "GitHub", href: site.links.github },
  { label: "LinkedIn", href: site.links.linkedin },
].filter((l) => l.href);

export function Contact() {
  return (
    <section id="contact" className="border-t border-line bg-surface">
      <Container className="py-14 md:py-20">
        <div className="grid gap-8 rounded-lg border border-line bg-canvas p-6 md:grid-cols-[1.2fr_1fr] md:gap-12 md:p-10">
          <div>
            <Image
              src={PROFILE_PHOTO_URL}
              alt={`Portrait of ${site.name}`}
              width={80}
              height={80}
              sizes="80px"
              className="size-20 rounded-full object-cover"
            />
            <h2 className="mt-5 text-[28px] leading-9 font-semibold tracking-[-0.02em] md:text-[32px] md:leading-10">
              Tell me what you need built
            </h2>
            <p className="mt-3 max-w-lg text-base leading-7 text-secondary">
              Send a short brief and you will hear back from me, not a sales team. After a short call you get a scope,
              a timeline and a fixed quote.
            </p>
            <StartProject className={`${buttonPrimary} mt-6`} />
          </div>
          <div className="border-t border-line pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-12">
            <h3 className="text-sm font-medium text-secondary">Email</h3>
            <a
              href={`mailto:${site.email}`}
              className="mt-1 flex min-h-11 w-fit items-center text-lg font-medium tracking-[-0.01em] underline-offset-4 hover:underline"
            >
              {site.email}
            </a>
            <CopyButton text={site.email} label="Copy email" className="mt-1" />
            <h3 className="mt-7 text-sm font-medium text-secondary">Profiles</h3>
            <ul className="mt-1 grid grid-cols-2 gap-x-6">
              {profiles.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    {...externalLink}
                    aria-label={`${l.label} (opens in a new tab)`}
                    className="flex h-11 items-center justify-between border-b border-line text-sm font-medium transition-colors hover:border-ink"
                  >
                    {l.label}
                    <ExternalLink {...icon} className="text-muted" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col gap-4 py-8 text-sm text-secondary md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-medium text-ink">{site.name}</p>
          <p className="mt-0.5 tabular-nums">
            © {new Date().getFullYear()} {site.company}
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="-mx-2 flex flex-wrap">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="flex h-11 items-center px-2 transition-colors hover:text-ink md:px-3">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </footer>
  );
}

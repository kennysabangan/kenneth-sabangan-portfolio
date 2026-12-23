import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StartProject } from "@/components/inquiry";
import { CodeLink, LiveLink, PrivateNote } from "@/components/project-links";
import { Container, Tag, buttonPrimary, buttonSecondary, icon } from "@/components/ui";
import { getProject, isProduct, projects, site } from "@/config/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const url = `/work/${project.slug}`;
  const title = `${project.name} case study`;
  return {
    title,
    description: project.pitch,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      siteName: site.name,
      title,
      description: project.pitch,
      images: [{ url: project.image, alt: project.imageAlt }],
    },
    twitter: { card: "summary_large_image", title, description: project.pitch, images: [project.image] },
  };
}

const heading = "text-xl leading-7 font-semibold tracking-[-0.015em]";

export default async function CaseStudy({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <main id="main">
      <Container className="pt-6 pb-14 md:pt-8 md:pb-20">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center text-sm text-secondary">
            <li>
              <Link href="/#work" className="-ml-1.5 flex h-11 items-center px-1.5 underline-offset-4 hover:text-ink hover:underline">
                Work
              </Link>
            </li>
            <li aria-hidden className="mr-1.5 text-muted">/</li>
            <li aria-current="page" className="text-ink">{project.name}</li>
          </ol>
        </nav>

        <header className="mt-3 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-2xl">
            <h1 className="text-[34px] leading-10 font-semibold tracking-[-0.03em] md:text-[44px] md:leading-[50px]">
              {project.name}
            </h1>
            <p className="mt-3 text-[17px] leading-7 text-secondary">{project.pitch}</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <LiveLink project={project} className={buttonPrimary} />
            <CodeLink project={project} />
          </div>
        </header>

        <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-lg border border-line bg-surface">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            preload
            sizes="(min-width: 1200px) 1152px, 100vw"
            className="object-cover object-top"
          />
        </div>

        <div className="mt-10 grid gap-12 md:mt-14 lg:grid-cols-[1fr_300px] lg:gap-20">
          <div className="flex flex-col gap-12">
            <div className="grid gap-10 md:grid-cols-2 md:gap-12">
              <section>
                <h2 className={heading}>Business problem</h2>
                <p className="mt-3 text-base leading-7 text-secondary">{project.problem}</p>
              </section>
              <section>
                <h2 className={heading}>Solution</h2>
                <p className="mt-3 text-base leading-7 text-secondary">{project.solution}</p>
              </section>
            </div>
            <section>
              <h2 className={heading}>Key capabilities</h2>
              <dl className="mt-4 border-t border-line">
                {project.capabilities.map((c) => (
                  <div key={c.title} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[200px_1fr] sm:gap-6">
                    <dt className="text-[15px] leading-6 font-medium">{c.title}</dt>
                    <dd className="text-[15px] leading-6 text-secondary">{c.body}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <section>
              <h2 className={heading}>Architecture</h2>
              <p className="mt-3 max-w-[68ch] text-base leading-7 text-secondary">{project.architecture}</p>
            </section>
          </div>

          <aside aria-label="Project details">
            <dl className="border-t border-line text-sm">
              <Detail term="Category">{project.category}</Detail>
              <Detail term="Status">{isProduct(project) ? "Shipped product" : "Live demo with sample data"}</Detail>
              <Detail term="Stack and features">
                <span className="flex flex-wrap gap-1.5">
                  {project.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </span>
              </Detail>
              <Detail term="Source">{project.repo ? "Public on GitHub" : <PrivateNote />}</Detail>
            </dl>
          </aside>
        </div>
      </Container>

      <section className="border-y border-line bg-surface">
        <Container className="flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between md:py-12">
          <div className="max-w-xl">
            <h2 className="text-2xl leading-8 font-semibold tracking-[-0.02em]">Need something like this?</h2>
            <p className="mt-2 text-base leading-7 text-secondary">
              {isProduct(project) ? "See the product first, then" : "Try the demo first, then"} send a short brief about
              your own project.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <StartProject type={project.inquiry} />
            <LiveLink project={project} className={buttonSecondary} />
          </div>
        </Container>
      </section>

      <Container className="py-8 md:py-10">
        <nav aria-label="More projects" className="grid grid-cols-2 items-center gap-4 md:grid-cols-[1fr_auto_1fr]">
          <Link href={`/work/${previous.slug}`} className="group flex min-h-14 min-w-0 items-center gap-3 rounded-md">
            <ChevronLeft {...icon} className="shrink-0 text-muted" />
            <span className="min-w-0">
              <span className="block text-[13px] text-secondary">Previous</span>
              <span className="block text-[15px] font-medium underline-offset-4 group-hover:underline">{previous.name}</span>
            </span>
          </Link>
          <Link href="/#work" className={`${buttonSecondary} order-last col-span-2 md:order-none md:col-span-1`}>
            Back to Work
          </Link>
          <Link href={`/work/${next.slug}`} className="group flex min-h-14 min-w-0 items-center justify-end gap-3 rounded-md text-right">
            <span className="min-w-0">
              <span className="block text-[13px] text-secondary">Next</span>
              <span className="block text-[15px] font-medium underline-offset-4 group-hover:underline">{next.name}</span>
            </span>
            <ChevronRight {...icon} className="shrink-0 text-muted" />
          </Link>
        </nav>
      </Container>
    </main>
  );
}

function Detail({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-line py-4">
      <dt className="text-[13px] text-secondary">{term}</dt>
      <dd className="mt-1.5 leading-6">{children}</dd>
    </div>
  );
}

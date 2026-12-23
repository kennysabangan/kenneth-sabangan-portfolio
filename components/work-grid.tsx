"use client";

import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { categories, projects, type Category, type Project } from "@/config/site";
import { CodeLink, LiveLink, PrivateNote } from "./project-links";
import { Tag } from "./ui";

const cardLink =
  "inline-flex h-11 items-center gap-2 rounded-md px-2.5 text-sm font-medium whitespace-nowrap transition-colors hover:bg-surface sm:px-4";

type Filter = "All" | Category;

const filters: { label: Filter; count: number }[] = [
  { label: "All", count: projects.length },
  ...categories.map((c) => ({ label: c, count: projects.filter((p) => p.category === c).length })),
];

const transition = { duration: 0.22, ease: [0.22, 1, 0.36, 1] as const };

export function WorkGrid() {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <MotionConfig reducedMotion="user" transition={transition}>
      <div
        role="group"
        aria-label="Filter work by category"
        className="mt-8 flex flex-wrap gap-1 rounded-lg border border-line bg-surface p-1 md:w-fit"
      >
        {filters.map(({ label, count }) => {
          const active = label === filter;
          return (
            <button
              key={label}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(label)}
              className={`relative flex h-11 cursor-pointer items-center rounded-md px-3 text-sm font-medium whitespace-nowrap transition-colors md:h-9 ${
                active ? "text-accent" : "text-secondary hover:text-ink"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="active-filter"
                  className="absolute inset-0 rounded-md border border-accent bg-canvas"
                />
              )}
              <span className="relative">{label}</span>
              <span className={`relative ml-2 text-[13px] font-normal tabular-nums ${active ? "text-accent" : "text-muted"}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        {`Showing ${visible.length} ${visible.length === 1 ? "project" : "projects"}`}
      </p>
      <ul className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        <AnimatePresence initial={false} mode="popLayout">
          {visible.map((p) => (
            <motion.li
              key={p.slug}
              layout="position"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="min-w-0"
            >
              <ProjectCard project={p} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </MotionConfig>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const href = `/work/${project.slug}`;
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-line bg-canvas transition-colors hover:border-line-strong">
      {/* The title links to the same page, so this larger target stays out of the tab order. */}
      <Link href={href} tabIndex={-1} aria-hidden className="relative block aspect-[16/10] border-b border-line bg-surface">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(min-width: 1200px) 564px, (min-width: 768px) 46vw, 100vw"
          className="object-cover object-top"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex h-6 items-center rounded-full border border-line-strong px-2.5 text-xs font-medium text-secondary">
            {project.category}
          </span>
          {!project.repo && <PrivateNote />}
        </div>
        <h3 className="mt-2 text-xl md:mt-4 leading-7 font-semibold tracking-[-0.015em]">
          <Link href={href} className="flex min-h-11 w-fit items-center rounded-sm underline-offset-4 hover:underline md:min-h-0">
            {project.name}
          </Link>
        </h3>
        <p className="mt-0.5 text-[15px] md:mt-1.5 leading-6 text-secondary">{project.pitch}</p>
        <ul aria-label="Technology" className="mt-4 mb-6 flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <li key={t}>
              <Tag>{t}</Tag>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-1">
          <LiveLink project={project} />
          <Link href={href} aria-label={`Case study: ${project.name}`} className={cardLink}>
            Case study
          </Link>
          <CodeLink project={project} className={cardLink} />
        </div>
      </div>
    </article>
  );
}

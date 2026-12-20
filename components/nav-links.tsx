"use client";

import { useEffect, useState } from "react";

type Link = { readonly label: string; readonly href: string };

/** Mono uppercase nav; the section in view gets an ochre underline. */
export function NavLinks({ links }: { links: readonly Link[] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = links
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [links]);

  return (
    <ul className="flex items-center gap-6 md:gap-8">
      {links.map((l) => (
        <li key={l.href}>
          <a
            href={l.href}
            aria-current={active === l.href ? "location" : undefined}
            className={`border-b-2 pb-1 font-mono text-[12px] tracking-[0.08em] uppercase transition-colors md:text-[13px] ${
              active === l.href ? "border-ochre text-ink" : "border-transparent text-muted hover:text-ink"
            }`}
          >
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

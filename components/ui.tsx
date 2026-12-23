import type { ReactNode } from "react";

export const externalLink = { target: "_blank", rel: "noopener noreferrer" } as const;

const buttonBase =
  "inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-md px-4 text-sm font-medium whitespace-nowrap transition-colors";
export const buttonPrimary = `${buttonBase} bg-accent text-white hover:bg-accent-hover`;
export const buttonSecondary = `${buttonBase} border border-line-strong bg-canvas text-ink hover:bg-surface`;

export const iconButton =
  "inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-md text-ink transition-colors hover:bg-surface";

export const icon = { size: 16, strokeWidth: 1.5, "aria-hidden": true } as const;

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-4 sm:px-6 ${className}`}>{children}</div>;
}

export function SectionHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="max-w-2xl">
      <h2 className="text-[28px] leading-9 font-semibold tracking-[-0.02em] md:text-[32px] md:leading-10">{title}</h2>
      {children && <p className="mt-3 text-base leading-7 text-secondary">{children}</p>}
    </div>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex h-6 items-center rounded border border-line bg-surface px-2 text-xs text-secondary">
      {children}
    </span>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Container, buttonPrimary, buttonSecondary } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-[60dvh] items-center">
      <Container className="py-16">
        <h1 className="text-[32px] leading-10 font-semibold tracking-[-0.025em] md:text-[40px] md:leading-[48px]">
          This page doesn&apos;t exist
        </h1>
        <p className="mt-3 max-w-lg text-base leading-7 text-secondary">
          The link may be out of date, or the address may have a typo. All projects and case studies are listed under
          Work.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/" className={buttonPrimary}>
            Go to home page
          </Link>
          <Link href="/#work" className={buttonSecondary}>
            View work
          </Link>
        </div>
      </Container>
    </main>
  );
}

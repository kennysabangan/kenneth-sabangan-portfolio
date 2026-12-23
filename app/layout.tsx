import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { InquiryProvider } from "@/components/inquiry";
import { SiteFooter } from "@/components/sections";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/config/site";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], weight: ["400", "500", "600"] });

const title = `${site.name}, ${site.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.links.github }],
  creator: site.name,
  keywords: [
    "Kenneth Sabangan",
    "ScaleSolving LLC",
    "full-stack developer",
    "AI developer",
    "AI agent developer",
    "AI chatbot developer",
    "workflow automation",
    "integrate AI into existing app",
    "Next.js developer",
    "Supabase developer",
    "SaaS MVP",
    "web developer for hire",
    "SaaS dashboard",
    "landing page developer",
    "Upwork developer",
    "Fiverr developer",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title,
    description: site.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  email: `mailto:${site.email}`,
  worksFor: { "@type": "Organization", name: site.company },
  sameAs: [site.links.github, site.links.linkedin, site.links.fiverr, site.links.upwork].filter(
    Boolean,
  ),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} antialiased`}>
      <body className="min-h-dvh font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <InquiryProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </InquiryProvider>
      </body>
    </html>
  );
}

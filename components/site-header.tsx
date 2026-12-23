"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { PROFILE_PHOTO_URL, navLinks, site } from "@/config/site";
import { StartProject } from "./inquiry";
import { Sheet } from "./sheet";
import { Container, buttonPrimary, icon, iconButton } from "./ui";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  // The menu only exists below 768px, so close it if the window grows past that.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const onChange = () => desktop.matches && setMenuOpen(false);
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas">
      <a
        href="#main"
        className="absolute top-2 left-4 -translate-y-20 rounded-md bg-ink px-4 py-2.5 text-sm font-medium text-white focus:translate-y-0"
      >
        Skip to content
      </a>
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex h-11 min-w-0 items-center gap-3 rounded-md">
          <Image
            src={PROFILE_PHOTO_URL}
            alt=""
            width={40}
            height={40}
            loading="eager"
            sizes="40px"
            className="size-10 shrink-0 rounded-full object-cover"
          />
          <span className="text-[15px] font-semibold tracking-[-0.01em] whitespace-nowrap">{site.name}</span>
        </Link>
        <div className="hidden items-center gap-4 md:flex">
          <nav aria-label="Primary">
            <ul className="flex items-center">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="flex h-10 items-center rounded-md px-3 text-sm text-secondary transition-colors hover:bg-surface hover:text-ink"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <StartProject />
        </div>
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-haspopup="dialog"
          aria-label="Open menu"
          className={`${iconButton} -mr-3 md:hidden`}
        >
          <Menu {...icon} size={18} />
        </button>
      </Container>

      <Sheet open={menuOpen} onClose={closeMenu} label="Menu">
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-line pr-2 pl-5">
          <p className="text-sm font-medium">Menu</p>
          <button type="button" onClick={closeMenu} aria-label="Close menu" className={iconButton}>
            <X {...icon} size={18} />
          </button>
        </div>
        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-2">
          <ul>
            {navLinks.map((l) => (
              <li key={l.href} className="border-b border-line">
                <Link href={l.href} onClick={closeMenu} className="flex h-14 items-center text-lg font-medium">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="shrink-0 border-t border-line px-5 py-4">
          <StartProject className={`${buttonPrimary} w-full`} onOpen={closeMenu} />
          <p className="mt-3 text-center text-sm text-secondary">{site.email}</p>
        </div>
      </Sheet>
    </header>
  );
}

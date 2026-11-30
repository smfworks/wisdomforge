"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "WisdomForge", external: false },
  { href: "https://smfworks.com", label: "SMF Works", external: true },
  { href: "https://www.smfclearinghouse.com", label: "SMF Clearinghouse", external: true },
  { href: "https://agentshootout.com", label: "AI Shootout", external: true },
] as const;

function MenuIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="4" y1="6" x2="20" y2="6" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="18" x2="20" y2="18" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function NavLink({
  href,
  label,
  external,
  className,
  onClick,
}: {
  href: string;
  label: string;
  external: boolean;
  className: string;
  onClick?: () => void;
}) {
  if (external) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer" onClick={onClick}>
        {label}
      </a>
    );
  }

  return (
    <Link href={href} className={className} onClick={onClick}>
      {label}
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-accent bg-surface">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-2 sm:px-8 lg:px-10">
        <Link
          href="/"
          className="group flex min-h-11 items-center gap-2.5 rounded-[2px] text-fg transition-colors duration-150 hover:text-accent focus-visible:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          onClick={() => setOpen(false)}
        >
          <span className="flex size-7 items-end justify-center rounded-[2px] border border-border bg-raised pb-1" aria-hidden>
            <span className="block h-2.5 w-4 rounded-[1px] bg-accent" />
          </span>
          <span className="font-display text-lg font-medium tracking-[-0.015em] text-fg transition-colors duration-150 group-hover:text-accent group-focus-visible:text-accent">WisdomForge</span>
        </Link>

        <nav className="hidden items-center gap-2 lg:flex">
          {links.map((l) => (
            <NavLink
              key={l.href}
              href={l.href}
              label={l.label}
              external={l.external}
              className={cn(
                "inline-flex min-h-11 items-center rounded-[2px] px-3 font-sans text-[13px] tracking-[0.01em] transition-colors duration-150 hover:text-accent focus-visible:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                l.external ? "text-teal" : pathname === l.href ? "text-fg" : "text-muted",
              )}
            />
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-[2px] text-fg transition-colors duration-150 hover:text-accent focus-visible:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <XIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open ? (
        <nav className="border-t border-border bg-surface px-5 py-3 sm:px-8 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col">
            {links.map((l) => (
              <NavLink
                key={l.href}
                href={l.href}
                label={l.label}
                external={l.external}
                className={cn(
                  "flex min-h-11 items-center rounded-[2px] font-sans text-sm transition-colors duration-150 hover:text-accent focus-visible:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                  l.external ? "text-teal" : "text-fg",
                )}
                onClick={() => setOpen(false)}
              />
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}

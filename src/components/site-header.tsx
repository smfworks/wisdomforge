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
    <header className="sticky top-0 z-40 border-b border-border bg-bg/92 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex min-h-11 items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex size-8 items-end justify-center rounded-sm bg-raised pb-1 shadow-[var(--shadow-border)]" aria-hidden>
            <span className="block h-3 w-5 rounded-sm bg-accent" />
          </span>
          <span className="font-display text-lg tracking-tight text-fg">WisdomForge</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <NavLink
              key={l.href}
              href={l.href}
              label={l.label}
              external={l.external}
              className={cn(
                "rounded-md px-3 py-2 text-sm text-muted transition-colors duration-150 hover:text-fg",
                !l.external && pathname === l.href && "text-fg",
              )}
            />
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-md text-fg lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <XIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open ? (
        <nav className="border-t border-border px-4 py-3 lg:hidden">
          <div className="mx-auto flex max-w-6xl flex-col">
            {links.map((l) => (
              <NavLink
                key={l.href}
                href={l.href}
                label={l.label}
                external={l.external}
                className="flex min-h-11 items-center text-base text-fg"
                onClick={() => setOpen(false)}
              />
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}

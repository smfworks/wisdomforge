"use client";

import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";

const externalLinks = [
  { href: "https://smfworks.com", label: "SMF Works" },
  { href: "https://www.smfclearinghouse.com", label: "SMF Clearinghouse" },
  { href: "https://agentshootout.com", label: "Agent Shootout" },
  { href: "https://github.com/smfworks", label: "GitHub" },
  { href: "https://x.com/MichaelGannotti", label: "X" },
] as const;

function MenuIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="4" y1="7" x2="20" y2="7" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="17" x2="20" y2="17" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-200",
        open ? "bg-bg/96" : "header-canopy",
      )}
    >
      <nav
        aria-label="Primary"
        className="flex w-full items-center justify-between gap-4 px-6 py-3 sm:px-10 lg:px-12 lg:py-4 xl:px-16 2xl:px-20"
      >
        <Link
          href="/"
          className="inline-flex min-h-11 items-center font-display text-[1.25rem] font-normal tracking-[-0.015em] text-fg transition-colors duration-200 hover:text-accent focus-visible:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:text-[1.375rem]"
          onClick={() => setOpen(false)}
        >
          WisdomForge
        </Link>

        <div className="hidden items-center gap-6 lg:flex xl:gap-8">
          {externalLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex min-h-11 items-center font-sans text-[0.875rem] font-normal tracking-[0.025em] text-teal transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-2.5 after:h-px after:origin-left after:scale-x-0 after:bg-accent/80 after:transition-transform after:duration-200 hover:text-fg hover:after:scale-x-100 focus-visible:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center text-fg transition-colors duration-200 hover:text-accent focus-visible:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <XIcon /> : <MenuIcon />}
        </button>
      </nav>

      {open ? (
        <div className="bg-bg/96 px-6 pt-1 pb-6 sm:px-10 lg:hidden">
          <div className="flex flex-col">
            {externalLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center font-sans text-[0.9375rem] tracking-[0.02em] text-teal transition-colors duration-200 hover:text-fg focus-visible:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}

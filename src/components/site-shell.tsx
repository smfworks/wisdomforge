import type { ReactNode } from "react";
import { SiteHeader } from "./site-header";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-bg text-fg">
      <SiteHeader />
      <div className="flex-1">{children}</div>
      <footer className="px-6 py-6 sm:px-12">
        <a
          href="/privacy"
          className="inline-flex min-h-11 items-center font-sans text-sm tracking-[0.04em] text-teal underline decoration-accent/40 underline-offset-4"
        >
          Privacy
        </a>
      </footer>
    </div>
  );
}


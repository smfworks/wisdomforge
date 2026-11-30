import type { Metadata } from "next";
import { CONTACT_EMAIL, SITE_ORIGIN } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "SMF WisdomForge has no accounts and no forms. It does not ask for or store anything about you or your child.",
  alternates: { canonical: `${SITE_ORIGIN}/privacy` },
};

export default function PrivacyPage() {
  return (
    <main className="bg-bg px-6 pt-28 pb-20 sm:px-12">
      <article className="mx-auto max-w-2xl">
        <h1 className="font-display text-4xl font-normal tracking-[-0.03em] text-fg">
          Privacy
        </h1>
        <p className="mt-3 font-sans text-sm tracking-[0.04em] text-teal">
          Last updated: November 30, 2026.
        </p>
        <div className="mt-8 space-y-5 font-serif text-lg leading-relaxed text-fg/95">
          <p>
            SMF WisdomForge is part of SMF Works, a human-AI research lab. This
            site has no accounts and no forms, and it does not ask for or store
            anything about you or your child.
          </p>
          <p>
            The site loads Google Analytics (G-0RNLM989BG), which may set
            cookies to count visits in aggregate. We do not sell personal
            information.
          </p>
          <p>
            Questions:{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-teal underline decoration-accent/40 underline-offset-4"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </div>
      </article>
    </main>
  );
}

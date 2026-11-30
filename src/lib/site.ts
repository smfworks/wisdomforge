/** Public origin used for sitemap, robots, JSON-LD, and llms.txt. */
export const SITE_ORIGIN = "https://smfwisdomforge.com";

/**
 * Revision date for sitemap lastmod.
 * Bump when public pages change in a way agents should notice.
 */
export const SITE_UPDATED = "2026-11-30";

export const SITE_NAME = "SMF WisdomForge";

export const SITE_TITLE = "SMF Wisdom Forge: an iPhone app for homeschooling families";

/**
 * Approved "What" answer. Meta description and Organization description use this.
 * The three Q&As below are the visible copy and FAQPage text. Do not paraphrase.
 */
export const SITE_DEFINITION =
  "SMF Wisdom Forge is an iPhone app for homeschooling families, from SMF Works, a human-AI research lab. It teaches through AI-written story lessons across ten subject modules, including math and history. Each lesson comes with practice questions and a Listen option that reads it aloud. It's coming soon to iPhone.";

export const FAQ_ITEMS = [
  {
    question: "What is SMF Wisdom Forge?",
    answer: SITE_DEFINITION,
  },
  {
    question: "Who is it for?",
    answer:
      "Parents who homeschool and want AI to help, without handing their child to a chatbot. A parent runs the app and picks an age group at the start of each session.",
  },
  {
    question: "How does it work?",
    answer:
      "The parent leads each session. Lessons are written by Apple's built-in on-device AI, which keeps them private, and parents can connect their own AI provider if they want richer stories. Math answers are checked by the app itself, not the AI. Children never chat with the AI: any AI chat is for adults only, behind an age check. It's free to start, with optional Pro features.",
  },
] as const;

export const ORG_NAME = "SMF Works";

export const CONTACT_EMAIL = "michael@smfworks.com";

export function absoluteUrl(path: string): string {
  if (path === "/") return SITE_ORIGIN;
  return `${SITE_ORIGIN}${path.startsWith("/") ? path : `/${path}`}`;
}

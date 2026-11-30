/** Public origin used for sitemap, robots, JSON-LD, and llms.txt. */
export const SITE_ORIGIN = "https://smfwisdomforge.com";

/**
 * Revision date for sitemap lastmod.
 * Bump when public pages change in a way agents should notice.
 */
export const SITE_UPDATED = "2026-11-30";

export const SITE_NAME = "SMF WisdomForge";

export const SITE_TITLE = "SMF WisdomForge: parent-led education in the age of AI";

/** One sentence. Visible copy, meta description, markup, and llms.txt use this. */
export const SITE_DEFINITION =
  "SMF WisdomForge is a parent-operated education project from SMF Works: ten subjects for four age groups, from age 5 to adult, where the parent teaches and AI assists. Mobile apps are coming soon.";

export const ORG_NAME = "SMF Works";

export const CONTACT_EMAIL = "michael@smfworks.com";

export function absoluteUrl(path: string): string {
  if (path === "/") return SITE_ORIGIN;
  return `${SITE_ORIGIN}${path.startsWith("/") ? path : `/${path}`}`;
}

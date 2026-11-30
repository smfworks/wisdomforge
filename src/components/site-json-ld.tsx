import { JsonLd } from "@/components/json-ld";
import { SITE_NAME, SITE_ORIGIN } from "@/lib/site";

const description =
  "WisdomForge is a parent-operated mobile education enhancement tool. Ten subjects, four ages. Parents prompt the lesson with AI assistance. The parent is the teacher.";

export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_ORIGIN}/#organization`,
      name: SITE_NAME,
      url: SITE_ORIGIN,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_ORIGIN}/#website`,
      name: SITE_NAME,
      url: SITE_ORIGIN,
      description,
      publisher: { "@id": `${SITE_ORIGIN}/#organization` },
    },
  ],
};

/** Site-wide structured data. Rendered from the root layout so the homepage HTML includes it. */
export function SiteJsonLd() {
  return <JsonLd data={siteJsonLd} />;
}

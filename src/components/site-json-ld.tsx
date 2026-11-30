import { JsonLd } from "@/components/json-ld";
import {
  CONTACT_EMAIL,
  FAQ_ITEMS,
  SITE_DEFINITION,
  SITE_NAME,
  SITE_ORIGIN,
} from "@/lib/site";

export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_ORIGIN}/#organization`,
      name: SITE_NAME,
      alternateName: "WisdomForge",
      url: `${SITE_ORIGIN}/`,
      logo: `${SITE_ORIGIN}/images/wisdomforge-hero.png`,
      description: SITE_DEFINITION,
      parentOrganization: { "@id": "https://smfworks.com/#organization" },
      email: CONTACT_EMAIL,
      sameAs: ["https://github.com/smfworks/wisdomforge"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_ORIGIN}/#website`,
      name: SITE_NAME,
      url: `${SITE_ORIGIN}/`,
      publisher: { "@id": `${SITE_ORIGIN}/#organization` },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_ORIGIN}/#faq`,
      url: `${SITE_ORIGIN}/`,
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

/** Site-wide structured data. Rendered from the root layout so the homepage HTML includes it. */
export function SiteJsonLd() {
  return <JsonLd data={siteJsonLd} />;
}

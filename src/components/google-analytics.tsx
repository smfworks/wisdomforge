/** GA4 measurement ID. Override with NEXT_PUBLIC_GA_ID. */
export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_ID || "G-0RNLM989BG";

/**
 * Site-wide GA4 tag. Literal scripts in the root layout `<head>`, not
 * `next/script`: Search Console's Analytics verification reads the initial
 * HTML head and does not execute `afterInteractive` tags (those SSR as a
 * preload link only).
 */
export function GoogleAnalytics() {
  const measurementId = JSON.stringify(GA_MEASUREMENT_ID);

  return (
    <>
      <script
        async
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`}
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', ${measurementId});
        `.replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}

import Script from "next/script";

/** GA4 measurement ID. Override with NEXT_PUBLIC_GA_ID. */
export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_ID || "G-0RNLM989BG";

/** Site-wide GA4 tag. Rendered from the root layout so every page loads gtag.js. */
export function GoogleAnalytics() {
  const measurementId = JSON.stringify(GA_MEASUREMENT_ID);

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', ${measurementId});
        `}
      </Script>
    </>
  );
}

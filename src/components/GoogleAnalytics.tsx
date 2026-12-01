import Script from "next/script";

interface GoogleAnalyticsProps {
  measurementId: string;
}

// Loaded with `lazyOnload` so gtag waits until the browser is idle and never
// competes with page content. GA4's enhanced measurement picks up client-side
// navigations from history changes, so no route listener is needed.
export const GoogleAnalytics = ({ measurementId }: GoogleAnalyticsProps) => {
  if (process.env.NODE_ENV !== "production") {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="lazyOnload"
      />
      <Script id="google-analytics" strategy="lazyOnload">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${measurementId}');
        `}
      </Script>
    </>
  );
};

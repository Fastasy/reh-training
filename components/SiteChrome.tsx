"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuoteFloat from "@/components/QuoteFloat";
import Tracking from "@/components/Tracking";
import PostHogTracker from "@/components/PostHogTracker";
import PageViewTracker from "@/components/PageViewTracker";
import { BookingProvider } from "@/components/BookingModal";
import { GTM_ID, GA_MEASUREMENT_ID } from "@/lib/analytics";

/**
 * Chooses the shell a route renders inside.
 *
 * The marketing site keeps its header, footer, quote float and analytics. The admin
 * panel (/admin/*) gets none of that: it is its own application shell, and — the point
 * that matters — it loads **no GTM, GA4 or PostHog**, so RSTL's own visits to the panel
 * can never show up in the GA4 property they are reading. A dashboard that counted its
 * own views would be lying.
 *
 * This lives in a client component only so it can read the pathname; the page content it
 * wraps is still rendered on the server and passed through as children.
 */
export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "";
  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/");

  if (isAdmin) {
    return <div className="flex min-h-svh flex-col bg-cream text-charcoal">{children}</div>;
  }

  return (
    <>
      <Script id="gtm" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
      </Script>
      <Script
        id="ga4"
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('js',new Date());gtag('config','${GA_MEASUREMENT_ID}');`}
      </Script>
      <Tracking />
      <PostHogTracker />
      <PageViewTracker />
      <BookingProvider>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <QuoteFloat />
      </BookingProvider>
    </>
  );
}

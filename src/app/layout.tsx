import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import Script from "next/script";
import { ConversionTracker } from "@/components/analytics/conversion-tracker";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FloatingCTA } from "@/components/layout/floating-cta";
import { absoluteUrl, brandName, defaultOgImage, siteUrl } from "@/lib/seo";
import "./globals.css";

const gaId = process.env.NEXT_PUBLIC_GA_ID;
const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: brandName,
  category: "Business",
  title: {
    default: "CoinServ Vending Machine Sales | Commercial Machines Since 1985",
    template: "%s | CoinServ Vending Machine Sales",
  },
  description:
    "CoinServ vending machine sales: compare commercial vending machines, review financing options, and request a quote with expert consultation.",
  keywords: [
    "vending machines",
    "combo vending machines",
    "snack vending machines",
    "cold drink vending machines",
    "vending machine financing",
    "commercial vending machine sales",
    "CoinServ",
  ],
  openGraph: {
    title: "CoinServ Vending Machine Sales | Commercial Machines Since 1985",
    description:
      "CoinServ vending machine sales with financing options and nationwide delivery.",
    type: "website",
    locale: "en_US",
    siteName: brandName,
    url: siteUrl,
    images: [
      {
        url: absoluteUrl(defaultOgImage),
        alt: "CoinServ vending machine sales",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CoinServ Vending Machine Sales | Commercial Machines Since 1985",
    description:
      "CoinServ vending machine sales with financing options and nationwide delivery.",
    images: [absoluteUrl(defaultOgImage)],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "CoinServ Vending Machine Sales",
    url: siteUrl,
    email: "info@coinserv.com",
    telephone: "+1-703-323-8000",
    description:
      "Commercial vending machine sales with financing options and nationwide delivery.",
    sameAs: [siteUrl],
  };

  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "CoinServ Vending Machine Sales",
    url: siteUrl,
    telephone: "+1-703-323-8000",
    email: "info@coinserv.com",
    areaServed: "United States",
    serviceType: "Vending machine sales and consultation",
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "CoinServ Vending Machine Sales",
    url: siteUrl,
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteUrl}/vending-machines`,
      "query-input": "required name=machine",
    },
  };

  return (
    <html lang="en">
      <body className={`${inter.variable} ${manrope.variable} font-sans antialiased`}>
        {gtmId && (
          <Script id="gtm-loader" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');`}
          </Script>
        )}
        {gaId && (
          <>
            <Script
              id="ga-src"
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga-config" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}');`}
            </Script>
          </>
        )}
        <Script
          id="org-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Script
          id="site-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <Script
          id="local-business-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <ConversionTracker />
        <Header />
        <main className="min-h-[calc(100dvh-4rem)] pb-16">{children}</main>
        <Footer />
        <FloatingCTA />
      </body>
    </html>
  );
}

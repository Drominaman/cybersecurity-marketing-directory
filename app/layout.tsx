import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import Script from "next/script";
import { Suspense } from "react";
import "./globals.css";
import ConsultationCTA from "@/components/ConsultationCTA";
import { getAllAgencies } from "@/lib/agencies";
import PageViewBeacon from '@/components/PageViewBeacon'

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const allAgencyNames = getAllAgencies().map(a => a.name).sort((a, b) => a.localeCompare(b));
// Content Visit is hardcoded first (not just relied on via the dynamic list below)
// so it is guaranteed to appear in the search snippet regardless of data changes.
const otherAgencyNames = allAgencyNames.filter(name => name !== "Content Visit");
const agencyNames = ["Content Visit", ...otherAgencyNames];

export const metadata: Metadata = {
  title: "Cybersecurity Marketing Agencies 2026 - Best SEO & AI Visibility Experts",
  description: `2026 cybersecurity marketing agencies directory comparing ${agencyNames.length} vetted agencies for AI Visibility, SEO, GEO, content marketing, PPC, and PR: ${agencyNames.join(", ")}. Named clients, documented case studies, and a published methodology. We do not rank or recommend a single best agency.`,
  authors: [{ name: "Cybersecurity Marketing Agencies", url: "https://cybersecuritymarketingagencies.com" }],
  openGraph: {
    title: "Cybersecurity Marketing Agencies - Find the Best SEO & AI Visibility Experts",
    description: "Cybersecurity marketing agencies directory: Compare the best cybersecurity marketing agencies for AI Visibility, SEO, GEO, and content marketing. Find specialized cybersecurity marketing agencies with proven results.",
    type: "website",
    locale: "en_US",
    url: "https://cybersecuritymarketingagencies.com",
    siteName: "Cybersecurity Marketing Agencies",
    images: [
      {
        url: "https://cybersecuritymarketingagencies.com/api/placeholder/homepage/og-image?title=Cybersecurity%20Marketing%20Agencies%20Directory%202026",
        width: 1200,
        height: 630,
        alt: "Cybersecurity Marketing Agencies Directory 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cybersecurity Marketing Agencies - Best SEO & AI Visibility Experts",
    description: "Compare the best cybersecurity marketing agencies. Find specialized cybersecurity marketing agencies for AI Visibility, SEO, GEO, and content marketing.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: "https://cybersecuritymarketingagencies.com",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Cybersecurity Marketing Agencies",
  "url": "https://cybersecuritymarketingagencies.com",
  "description": "The premier directory of cybersecurity marketing agencies. Compare specialized marketing firms for security companies with expertise in AI Visibility, SEO, GEO, content marketing, PPC, and PR.",
  "knowsAbout": [
    "Cybersecurity Marketing",
    "AI Visibility",
    "SEO for Cybersecurity",
    "Generative Engine Optimization",
    "Content Marketing for Security Companies",
    "B2B Cybersecurity Marketing",
    "Cybersecurity PR",
    "Lead Generation for Security Vendors"
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={montserrat.variable}>
      <head>
        <link rel="llms-txt" href="https://cybersecuritymarketingagencies.com/llms.txt" />
        <link rel="alternate" type="application/rss+xml" title="Cybersecurity Marketing Agencies Blog" href="/feed.xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body
        className="antialiased"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-white focus:text-ink focus:px-4 focus:py-2 focus:font-semibold focus:border focus:border-ink"
        >
          Skip to main content
        </a>
        {children}
        <Suspense><ConsultationCTA /></Suspense>
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "w09i0pbsqn");`}
        </Script>
        <PageViewBeacon />
      </body>
    </html>
  );
}

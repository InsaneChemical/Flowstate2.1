import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/contact";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-dm",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const siteUrl = SITE_URL;
const title = "Website Design & Social Media Management for Small Businesses | Flowstate Media";
const description =
  "Flowstate Media builds fast, mobile-friendly websites and manages social media for small businesses in the US, UK, Ireland and Europe. Websites from $450.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Flowstate Media" },
  description,
  keywords: [
    "website design for small business",
    "social media management",
    "small business website",
    "affordable web design",
  ],
  authors: [{ name: "Flowstate Media" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Flowstate Media",
    title,
    description,
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Flowstate Media: websites and social media that bring small businesses customers",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${siteUrl}/#organization`,
  name: "Flowstate Media",
  url: siteUrl,
  logo: `${siteUrl}/logo-transparent.png`,
  image: `${siteUrl}/logo-transparent.png`,
  description,
  email: "nuno@flowstatemedia.co.za",
  telephone: "+27690390431",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressCountry: "ZA",
  },
  areaServed: ["US", "GB", "IE", "ZA", "Europe"],
  sameAs: [
    "https://www.instagram.com/flowstate.builds",
    "https://x.com/flowstatebuilds",
  ],
  serviceType: ["Website Design", "Social Media Management"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Flowstate Media services",
    itemListElement: [
      {
        "@type": "Offer",
        name: "Launch: one-page website",
        priceSpecification: { "@type": "PriceSpecification", price: "450", priceCurrency: "USD", minPrice: "450" },
        itemOffered: { "@type": "Service", name: "Website Design" },
      },
      {
        "@type": "Offer",
        name: "Business: up to 5 page website",
        priceSpecification: { "@type": "PriceSpecification", price: "900", priceCurrency: "USD", minPrice: "900" },
        itemOffered: { "@type": "Service", name: "Website Design" },
      },
      {
        "@type": "Offer",
        name: "Social Media Growth (monthly)",
        priceSpecification: { "@type": "UnitPriceSpecification", price: "450", priceCurrency: "USD", unitText: "MONTH" },
        itemOffered: { "@type": "Service", name: "Social Media Management" },
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable}`}>
      <body className="min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <a href="#main-content" className="skip-link">Skip to main content</a>
        {children}
      </body>
    </html>
  );
}


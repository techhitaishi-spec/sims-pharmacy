import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { BlisterScroll, MedicineDefs } from "@/components/Medicine";
import { MotionRoot } from "@/components/MotionRoot";
import { site, siteUrl } from "@/data/site";
import "@/styles/base.css";
import "@/styles/components.css";
import "@/styles/home.css";
import "@/styles/pages.css";

const besley = localFont({ src: "./fonts/besley-latin-wght-normal.woff2", weight: "400 900", variable: "--font-besley", display: "swap" });
const instrument = localFont({ src: "./fonts/instrument-sans-latin-standard-normal.woff2", weight: "400 700", variable: "--font-instrument", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${site.name}, Guntur | B.Pharm, Pharm.D and M.Pharm`, template: `%s | ${site.name}` },
  description: "SIMS College of Pharmacy in Guntur offers B.Pharm, Pharm.D and M.Pharm, approved by PCI and AICTE and affiliated to Acharya Nagarjuna University.",
  openGraph: { type: "website", siteName: site.name, locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#082415" };

const schema = {
  "@context": "https://schema.org", "@type": "CollegeOrUniversity", name: site.name, url: siteUrl, email: site.email, telephone: site.phones[0].label,
  parentOrganization: { "@type": "EducationalOrganization", name: site.group, url: site.groupUrl },
  address: { "@type": "PostalAddress", streetAddress: "Vijayawada Road, Mangaldas Nagar", addressLocality: "Guntur", addressRegion: "Andhra Pradesh", postalCode: "522001", addressCountry: "IN" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${besley.variable} ${instrument.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: "document.documentElement.setAttribute('data-js','')" }} /></head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <MedicineDefs />
        <MotionRoot />
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <BlisterScroll />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </body>
    </html>
  );
}

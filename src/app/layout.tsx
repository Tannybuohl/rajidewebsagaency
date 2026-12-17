import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Space_Grotesk, Manrope, IBM_Plex_Mono } from "next/font/google";
import { SITE_URL, STUDIO_EMAIL } from "@/lib/site";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#F4F3EF",
};

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const title = "Raji Dewebs — Web Design & Development Studio";
const description =
  "Raji Dewebs designs and builds distinctive websites, digital products, and brand experiences for ambitious businesses.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: "%s · Raji Dewebs",
  },
  description,
  keywords: [
    "Raji Dewebs",
    "web design studio",
    "web development",
    "UI/UX design",
    "Next.js studio",
    "Lagos web design",
  ],
  authors: [{ name: "Raji Dewebs", url: SITE_URL }],
  creator: "Raji Dewebs",
  publisher: "Raji Dewebs",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Raji Dewebs",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@rajidewebs",
  },
  alternates: {
    canonical: SITE_URL,
  },
  category: "design",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Raji Dewebs",
  url: SITE_URL,
  email: STUDIO_EMAIL,
  telephone: "+2348131245877",
  image: `${SITE_URL}/opengraph-image`,
  description,
  founder: {
    "@type": "Person",
    name: "Taiwo Raji",
    jobTitle: "Founder / Creative Director",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lagos",
    addressCountry: "NG",
  },
  areaServed: "Worldwide",
  sameAs: [
    "https://x.com/rajidewebs",
    "https://www.instagram.com/raji.dewebs",
    "https://www.linkedin.com/in/raji-dewebs-605897432",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${spaceGrotesk.variable} ${manrope.variable} ${ibmPlexMono.variable} overflow-x-hidden bg-studio font-body text-ink antialiased`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-black focus:px-4 focus:py-3 focus:font-display focus:text-xs focus:tracking-[0.08em] focus:text-white focus:uppercase"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-NRDCX3J94P" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-NRDCX3J94P');`}</Script>
        {children}
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Manrope, IBM_Plex_Mono } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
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

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Raji Dewebs — Web Design & Development Studio",
  description:
    "Raji Dewebs is a multidisciplinary digital studio. We design and build distinctive websites, digital products, and brand experiences for ambitious businesses.",
  keywords: [
    "Raji Dewebs",
    "web design studio",
    "web development",
    "UI/UX",
    "Next.js",
    "Lagos",
  ],
  authors: [{ name: "Raji Dewebs" }],
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    title: "Raji Dewebs — Web Design & Development Studio",
    description:
      "We design and build high-performing digital experiences for businesses, startups, creators, and ambitious brands.",
    type: "website",
    url: SITE_URL,
    images: ["/logo.png"],
  },
  alternates: {
    canonical: SITE_URL,
  },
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
        {children}
      </body>
    </html>
  );
}

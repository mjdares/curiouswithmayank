import type { Metadata } from "next";
import { IBM_Plex_Mono, Instrument_Serif, Manrope } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mayank Jain - Brand, Sales & Automation | Curious with Mayank",
  description:
    "Fourteen years between sales floors, marketing rooms and server logs. I train teams, build automation, and record conversations with founders on the Curious with Mayank podcast.",
  keywords: "Mayank Jain, speaker, podcaster, brand strategist, SME, startup, automation, branding, marketing, curious with mayank, machine with mayank",
  authors: [{ name: "Mayank Jain" }],
  creator: "Mayank Jain",
  metadataBase: new URL("https://curiouswithmayank.com"),
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Mayank Jain - Brand, Sales & Automation | Curious with Mayank",
    description:
      "Fourteen years between sales floors, marketing rooms and server logs. I train teams, build automation, and record conversations with founders.",
    url: "https://curiouswithmayank.com",
    siteName: "Curious with Mayank",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Curious with Mayank",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mayank Jain - Brand, Sales & Automation | Curious with Mayank",
    description:
      "Fourteen years between sales floors, marketing rooms and server logs. I train teams, build automation, and record conversations with founders.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
};

// Schema.org structured data
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://curiouswithmayank.com/about/#mayank",
  name: "Mayank Jain",
  alternateName: "Curious with Mayank",
  url: "https://curiouswithmayank.com/about/",
  image: "https://curiouswithmayank.com/mayank.jpg",
  description: "Speaker, Podcaster & Brand Strategist helping SMEs and startups with branding, automation, and business growth.",
  jobTitle: "Founder, Distk.in",
  knowsAbout: [
    "Brand Strategy",
    "Business Automation",
    "Podcasting",
    "Public Speaking",
    "SME Growth",
    "Startup Marketing"
  ],
  sameAs: [
    "https://www.linkedin.com/in/mj0/",
    "https://www.instagram.com/curiouswithmayank/",
    "https://youtube.com/@curiouswithmayank",
    "https://distk.in"
  ],
  worksFor: {
    "@type": "Organization",
    name: "Distk",
    url: "https://distk.in"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${manrope.variable} ${plexMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        {/* Google tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-Z13KGXNHNN"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-Z13KGXNHNN');
          `}
        </Script>
        {children}
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}

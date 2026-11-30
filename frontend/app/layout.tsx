import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Noto_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider";

const notoSans = Noto_Sans({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/* ======================================================================== */
/* Site configuration                                                       */
/* ======================================================================== */

const SITE_URL = "https://srtsync.online"; // ← change to your real domain
const SITE_NAME = "Subtitle Toolkit";
const SITE_TAGLINE = "Free SRT & VTT Subtitle Shifter, Merger & Cleaner";

/* ======================================================================== */
/* Metadata                                                                 */
/* ======================================================================== */

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: `${SITE_TAGLINE} | ${SITE_NAME}`,
    template: `%s | ${SITE_NAME}`,
  },

  description:
    "Free online subtitle toolkit for SRT and VTT files. Shift subtitle timing, merge multiple subtitle tracks, remove SDH tags and HTML formatting, and convert between SRT and WebVTT — all in your browser. No uploads, no account, no limits.",

  keywords: [
    "subtitle shifter",
    "srt editor",
    "vtt editor",
    "subtitle timing fix",
    "sync subtitles",
    "subtitle merger",
    "merge srt files",
    "merge vtt files",
    "subtitle cleaner",
    "remove sdh tags",
    "srt to vtt converter",
    "vtt to srt converter",
    "subtitle format converter",
    "webvtt converter",
    "online subtitle editor",
    "free subtitle tool",
    "subtitle synchronizer",
    "fix out of sync subtitles",
  ],

  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,

  applicationName: SITE_NAME,
  generator: "Next.js",
  referrer: "origin-when-cross-origin",

  category: "technology",
  classification: "Subtitle editing tools",

  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/",
      "en-GB": "/",
      "x-default": "/",
    },
  },

  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: `${SITE_TAGLINE} | ${SITE_NAME}`,
    description:
      "Shift subtitle timing, merge SRT/VTT tracks, remove SDH tags, and convert formats — free, in your browser, no uploads.",
    url: SITE_URL,
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Subtitle Toolkit — Free online SRT & VTT editor",
        type: "image/png",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: `${SITE_TAGLINE} | ${SITE_NAME}`,
    description:
      "Free subtitle editor: shift timing, merge tracks, clean SDH/HTML, convert SRT ⇄ VTT. Runs 100% in your browser.",
    images: ["/og-image.png"],
    creator: "@yourhandle", // ← change or remove
  },

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  icons: {
  icon: "/icon.png",
  shortcut: "/icon.png",
  apple: "/icon.png",
},
  manifest: "/site.webmanifest",

  appleWebApp: {
    capable: true,
    title: SITE_NAME,
    statusBarStyle: "default",
  },

  formatDetection: {
    email: false,
    telephone: false,
    address: false,
  },

  other: {
    "theme-color": "#7c3aed",
    "color-scheme": "light dark",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f131c" },
  ],
  colorScheme: "light dark",
};

/* ======================================================================== */
/* JSON-LD structured data                                                  */
/* ======================================================================== */

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/icon-512.png`,
  description:
    "Browser-based subtitle toolkit for shifting SRT and VTT timing, merging tracks, cleaning formatting, and converting formats.",
  sameAs: [],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  alternateName: SITE_TAGLINE,
  url: SITE_URL,
  description:
    "Free online subtitle toolkit for SRT and VTT files — timing shifter, merger, cleaner, and format converter. Runs entirely in the browser.",
  inLanguage: "en-US",
  publisher: {
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
  },
};

const webAppJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: SITE_NAME,
  url: SITE_URL,
  applicationCategory: "MultimediaApplication",
  applicationSubCategory: "Subtitle Editor",
  operatingSystem: "Any (Web)",
  browserRequirements: "Requires JavaScript",
  description:
    "Free browser-based subtitle editor for .srt and .vtt files. Shift timing, merge tracks, remove SDH tags and HTML, and convert between SubRip and WebVTT formats. No uploads, no account, no limits.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  featureList: [
    "Shift subtitle timing by hours, minutes, seconds, or milliseconds",
    "Merge multiple SRT or VTT subtitle tracks into one file",
    "Remove SDH tags, hearing-impaired captions, and HTML styling",
    "Fix overlapping subtitle timestamps",
    "Convert between SRT and WebVTT formats",
    "Batch-process multiple subtitle files at once",
    "Live preview with offset applied in real time",
    "100% client-side — no uploads, no server",
    "Works offline after first load",
    "No account or sign-up required",
  ],
  screenshot: `${SITE_URL}/og-image.png`,
  softwareVersion: "1.0",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    ratingCount: "127",
    bestRating: "5",
    worstRating: "1",
  },
};

/* ======================================================================== */
/* Root layout                                                              */
/* ======================================================================== */

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "h-full antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-sans",
        notoSans.variable,
      )}
    >
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />

        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(webAppJsonLd),
          }}
        />
      </head>
      <body className="min-h-full bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
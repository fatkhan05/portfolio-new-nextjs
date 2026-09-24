import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://fatkhanakbar.my.id";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Fatkhan Akbar | Software Engineer & Web Developer",
    template: "%s | Fatkhan Akbar",
  },
  description:
    "Official Portfolio of Fatkhan Akbar — Software Engineer specializing in Next.js, TypeScript, Laravel, REST APIs, and AI automation solutions.",
  keywords: [
    "Fatkhan Akbar",
    "fatkhanakbar",
    "FATKHAN AKBAR",
    "Fatkhan Akbar Developer",
    "Fatkhan Akbar Software Engineer",
    "Fatkhan Akbar Portfolio",
    "Fatkhan Akbar Web Developer",
    "Fatkhan Akbar Indonesia",
    "fatkhanakbar.my.id",
    "Software Engineer Indonesia",
    "Full Stack Developer Fatkhan Akbar",
    "Web Developer Fatkhan Akbar",
    "Next.js Developer Indonesia",
    "Laravel Developer Indonesia",
  ],
  authors: [{ name: "Fatkhan Akbar", url: SITE_URL }],
  creator: "Fatkhan Akbar",
  publisher: "Fatkhan Akbar",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "profile",
    url: SITE_URL,
    title: "Fatkhan Akbar | Software Engineer & Web Developer",
    description:
      "Official Portfolio of Fatkhan Akbar — Software Engineer specializing in Next.js, TypeScript, Laravel, and AI automation solutions.",
    siteName: "Fatkhan Akbar Portfolio",
    images: [
      {
        url: "/image/main-loggo.webp",
        width: 800,
        height: 800,
        alt: "Fatkhan Akbar - Software Engineer & Web Developer",
      },
    ],
    locale: "en_US",
    alternateLocale: ["id_ID"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fatkhan Akbar | Software Engineer & Web Developer",
    description:
      "Official Portfolio of Fatkhan Akbar — Software Engineer specializing in Next.js, TypeScript, Laravel, and AI automation solutions.",
    images: ["/image/main-loggo.webp"],
    creator: "@fatkhanakbar",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [{ url: "/image/main-loggo.webp", type: "image/webp" }],
    shortcut: ["/image/main-loggo.webp"],
    apple: ["/image/main-loggo.webp"],
  },
  verification: {
    google: "GOOGLE_SITE_VERIFICATION_PLACEHOLDER",
    other: {
      "msvalidate.01": "BING_SITE_VERIFICATION_PLACEHOLDER",
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#070B17",
};

// JSON-LD Structured Data for Person & WebSite Schema
const jsonLdData = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: "Fatkhan Akbar",
    givenName: "Fatkhan",
    familyName: "Akbar",
    alternateName: [
      "fatkhanakbar",
      "FATKHAN AKBAR",
      "Fatkhan Akbar Developer",
      "Fatkhan Akbar Software Engineer",
      "Fatkhan Akbar Web Developer",
    ],
    url: SITE_URL,
    image: `${SITE_URL}/image/main-loggo.webp`,
    jobTitle: "Software Engineer",
    description:
      "Fatkhan Akbar is a Software Engineer specializing in Next.js, TypeScript, Laravel, REST APIs, and AI automation solutions.",
    sameAs: [
      "https://github.com/fatkhan05",
      "https://linkedin.com/in/fatkhanakbar",
      "mailto:fatkhanakbar46@gmail.com",
    ],
    knowsAbout: [
      "Software Engineering",
      "Web Development",
      "Full Stack Development",
      "Next.js",
      "React",
      "TypeScript",
      "Laravel",
      "PHP",
      "Node.js",
      "REST API",
      "AI Automation",
    ],
    nationality: {
      "@type": "Country",
      name: "Indonesia",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: "Fatkhan Akbar Portfolio",
    alternateName: "Fatkhan Akbar Website",
    description:
      "Official Portfolio Website of Fatkhan Akbar - Software Engineer & Web Developer",
    publisher: {
      "@id": `${SITE_URL}/#person`,
    },
    inLanguage: ["en-US", "id-ID"],
  },
  {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${SITE_URL}/#profilepage`,
    url: SITE_URL,
    name: "Fatkhan Akbar - Software Engineer Portfolio",
    mainEntity: {
      "@id": `${SITE_URL}/#person`,
    },
  },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        <link rel="icon" type="image/webp" href="/image/main-loggo.webp" />
        <link rel="apple-touch-icon" href="/image/main-loggo.webp" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
        />
      </head>
      <body className="bg-grid min-h-screen flex flex-col antialiased">
        {children}
      </body>
    </html>
  );
}

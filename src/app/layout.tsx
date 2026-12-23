import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import { SITE_CONFIG } from "@/content/site";
import { PortfolioShell } from "@/components/PortfolioShell";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#060711",
};

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: `${SITE_CONFIG.name} — ${SITE_CONFIG.roleTitle}`,
  description:
    "Final-year B.Tech AI & Data Science student (2027, CGPA 8.28) and Co-Founder of Vmakitec Services & Tech Solutions. Seeking AI/ML and Data Science internships.",
  keywords: [
    "Irfan Khan J",
    "AI/ML",
    "Data Science",
    "Python",
    "SQL",
    "PostgreSQL",
    "SQLite",
    "Power BI",
    "Portfolio",
    "Chennai",
    "Vmakitec",
  ],
  authors: [{ name: SITE_CONFIG.name }],
  openGraph: {
    type: "website",
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.roleTitle}`,
    description: SITE_CONFIG.heroLine,
    siteName: `${SITE_CONFIG.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.roleTitle}`,
    description: SITE_CONFIG.heroLine,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_CONFIG.name,
    jobTitle: "B.Tech AI & Data Science Student · Co-Founder at Vmakitec",
    email: `mailto:${SITE_CONFIG.email}`,
    url: SITE_CONFIG.siteUrl,
    sameAs: [
      SITE_CONFIG.links.github,
      SITE_CONFIG.links.linkedin,
      SITE_CONFIG.links.vmakitec,
    ],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: SITE_CONFIG.college,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chennai",
      addressCountry: "IN",
    },
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(sessionStorage.getItem("ik-4dx-intro-seen")||window.matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.dataset.skipIntro="1";}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen bg-[#060711] text-[#F5F6FF] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-[#00E5FF] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:uppercase focus:tracking-wider focus:text-[#060711]"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <PortfolioShell>{children}</PortfolioShell>
      </body>
    </html>
  );
}

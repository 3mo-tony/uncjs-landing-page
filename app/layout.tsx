import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, IBM_Plex_Sans } from "next/font/google";
import { getSiteUrl, isProductionDeployment, siteConfig } from "@/lib/site";
import "./globals.css";

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-mono",
  display: "swap",
});

const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const siteUrl = getSiteUrl();
const indexable = isProductionDeployment();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A1E30",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteConfig.fullTitle,
    template: "%s · unc.js",
  },
  description: siteConfig.description,
  keywords: [
    "unc.js",
    "uncjs",
    "node cli scaffold",
    "express backend generator",
    "crud generator node",
    "mongoose scaffold cli",
    "prisma scaffold cli",
    "sequelize scaffold cli",
    "node backend boilerplate generator",
  ],
  authors: [{ name: siteConfig.author, url: "https://github.com/3mo-tony" }],
  creator: siteConfig.author,
  publisher: siteConfig.name,
  applicationName: siteConfig.name,
  category: "technology",
  robots: indexable
    ? {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
          "max-video-preview": -1,
        },
      }
    : {
        index: false,
        follow: false,
        googleBot: { index: false, follow: false },
      },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: siteConfig.name,
    title: siteConfig.fullTitle,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.fullTitle,
    description:
      "Scaffold Express apps, wire your ORM, and generate full CRUD modules in one command.",
  },
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: [{ url: "/logo.svg", type: "image/svg+xml" }],
    apple: [{ url: "/logo.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${mono.variable} ${sans.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}

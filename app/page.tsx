import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import WhySection from "@/components/WhySection";
import HowItWorks from "@/components/HowItWorks";
import OrmSupport from "@/components/OrmSupport";
import FileTree from "@/components/FileTree";
import Footer from "@/components/Footer";
import { HomePageJsonLd } from "@/components/JsonLd";
import { getSiteUrl, siteConfig } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = getSiteUrl();

  return {
    title: {
      absolute: siteConfig.fullTitle,
    },
    description: siteConfig.description,
    alternates: {
      canonical: siteUrl,
    },
    openGraph: {
      title: siteConfig.fullTitle,
      description: siteConfig.description,
      url: siteUrl,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: siteConfig.fullTitle,
      description: siteConfig.description,
    },
  };
}

export default function Home() {
  return (
    <>
      <HomePageJsonLd />
      <main className="min-h-screen overflow-x-hidden bg-bg">
        <Nav />
        <Hero />
        <WhySection />
        <HowItWorks />
        <OrmSupport />
        <FileTree />
        <Footer />
      </main>
    </>
  );
}

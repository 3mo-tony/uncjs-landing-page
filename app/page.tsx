import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import WhySection from "@/components/WhySection";
import HowItWorks from "@/components/HowItWorks";
import OrmSupport from "@/components/OrmSupport";
import FileTree from "@/components/FileTree";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import { HomePageJsonLd } from "@/components/JsonLd";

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
        <Faq />
        <Footer />
      </main>
    </>
  );
}

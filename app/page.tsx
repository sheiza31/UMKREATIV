import HeaderSection from "./components/HeaderSection";
import Footer from "./components/Footer";
import Announcement from "./components/Announcement";
import HeroSection from "./components/HeroSection";
import ServicesSection from "./components/ServicesSection";
import PortfolioSection from "./components/PortfolioSection";
import CaraKerja from "./components/CaraKerja";
import PricingSection from "./components/PricingSection";
import Testimonials from "./components/Testimonials";
import Faq from "./components/faq";
import FinalCta from "./components/FinalCTA";

export default function Home() {
  return (
    <>
      <HeaderSection />
      <main className="w-full pt-20 bg-surface">
        <HeroSection />
        <ServicesSection />
        <PortfolioSection />
        <CaraKerja />
        <PricingSection />
        <Testimonials />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}

import Footer from "@/components/home/footer";
import HeroSection from "@/components/home/hero-section";
import HeroSpotlightCard from "@/components/home/hero-spotlight-card";
import PortfolioShowcase from "@/components/home/portfolio-showcase";
import ServicesSection from "@/components/home/services-selection";

export default function Home() {
  return (
    <main className="bg-black">
      <HeroSection />
      <ServicesSection />
      <PortfolioShowcase />
      <HeroSpotlightCard />
      <Footer />
    </main>
  );
}

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SocialProofSection from "@/components/SocialProofSection";
import FeaturesSection from "@/components/FeaturesSection";
import DomainInfoSection from "@/components/DomainInfoSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <SocialProofSection />
      <FeaturesSection />
      <DomainInfoSection />
      <CTASection />
      <Footer />
    </>
  );
}

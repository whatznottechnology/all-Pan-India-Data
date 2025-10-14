import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CategoriesSection from "@/components/CategoriesSection";
import VideoSection from "@/components/VideoSection";
import ProductSnapshots from "@/components/ProductSnapshots";
import HowItWorksSection from "@/components/HowItWorksSection";
import DataVisualization from "@/components/DataVisualization";
import BenefitsSection from "@/components/BenefitsSection";
import PricingSection from "@/components/PricingSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen w-full">
      <Navbar />
      <HeroSection />
      <CategoriesSection />
      <VideoSection />
      <ProductSnapshots />
      <HowItWorksSection />
      <DataVisualization />
      <BenefitsSection />
      <PricingSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

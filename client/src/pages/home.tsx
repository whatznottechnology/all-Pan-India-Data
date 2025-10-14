import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CategoriesSection from "@/components/CategoriesSection";
import CTAWithTimer from "@/components/CTAWithTimer";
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
      <CTAWithTimer 
        title="Don't Miss This Limited-Time Offer! 🎁"
        subtitle="Get instant access to 110Cr+ verified database with special pricing - Only for today!"
        buttonText="🚀 Claim Your Database Now"
      />
      <VideoSection />
      <ProductSnapshots />
      <CTAWithTimer 
        title="Ready to 10X Your Business Growth? 📈"
        subtitle="Join 10,000+ businesses already using our database to reach their customers"
        buttonText="Get Complete Access Now"
        variant="secondary"
      />
      <HowItWorksSection />
      <DataVisualization />
      <BenefitsSection />
      <PricingSection />
      <CTAWithTimer 
        title="Last Chance - Special Pricing Ends Soon! ⏰"
        subtitle="Secure your lifetime access to India's most comprehensive database today"
        buttonText="💎 Buy Now - Limited Offer"
      />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

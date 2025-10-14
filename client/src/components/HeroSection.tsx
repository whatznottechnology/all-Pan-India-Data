import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, Sparkles } from "lucide-react";
import heroImage from "@assets/20251015_0343_India Database_1760480945199.png";

export default function HeroSection() {
  return (
    <section className="relative w-full bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16 md:py-24 lg:py-32 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-700" />
      </div>

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6 text-center lg:text-left animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold border border-primary/20">
              <Sparkles className="w-4 h-4 animate-pulse" />
              <span>🎯 Updated 2025 • 140+ Categories • 110Cr+ Records</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Unlock India's Biggest{" "}
              <span className="text-primary bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Verified Business Database</span>{" "}
              in Seconds! 🚀
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
              Connect with B2B, B2C, Professionals, HNIs, & Companies across India. Your growth journey starts here! 💼
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <Button 
                size="lg" 
                className="text-lg px-8 group shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all"
                data-testid="button-buy-now-hero"
              >
                🎉 Get Instant Access Now
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="text-lg px-8 border-2"
                data-testid="button-learn-more"
              >
                Learn More
              </Button>
            </div>
            
            <div className="flex flex-wrap gap-6 justify-center lg:justify-start pt-6 text-sm">
              <div className="flex items-center gap-2 bg-card px-3 py-2 rounded-full border border-card-border">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span className="font-medium">110Cr+ Verified</span>
              </div>
              <div className="flex items-center gap-2 bg-card px-3 py-2 rounded-full border border-card-border">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span className="font-medium">⚡ Instant Download</span>
              </div>
              <div className="flex items-center gap-2 bg-card px-3 py-2 rounded-full border border-card-border">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span className="font-medium">📊 Excel Format</span>
              </div>
            </div>
          </div>
          
          {/* Hero Image */}
          <div className="relative animate-in fade-in slide-in-from-right-4 duration-1000 delay-300">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-lg blur-2xl" />
              <img 
                src={heroImage} 
                alt="All India Latest Database" 
                className="w-full h-auto rounded-lg relative z-10 shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, Sparkles } from "lucide-react";
import CountdownTimer from "./CountdownTimer";
import heroImage from "@assets/20251015_0343_India Database Hero Banner_simple_compose_01k7jcfbrrfx8rk51eq1dczkwj_1760481831658.png";

export default function HeroSection() {
  return (
    <section className="relative w-full bg-gradient-to-br from-primary/5 via-background to-accent/5 py-12 md:py-20 lg:py-28 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-700" />
      </div>

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        {/* Countdown Timer */}
        <div className="flex justify-center mb-4 md:mb-6 animate-in fade-in duration-700">
          <CountdownTimer />
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-4 md:space-y-6 text-center lg:text-left animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 md:px-4 py-2 rounded-full text-xs md:text-sm font-semibold border border-primary/20">
              <Sparkles className="w-3 md:w-4 h-3 md:h-4 animate-pulse" />
              <span>✨ Updated 2025 • 140+ Categories • 110Cr+ Verified Records</span>
            </div>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground leading-tight">
              India's Most Complete{" "}
              <span className="text-primary">Verified Business Database</span>{" "}
              – Instant Access! 🚀
            </h1>
            
            <p className="text-base md:text-lg lg:text-xl text-muted-foreground">
              Reach 110 Cr+ B2B, B2C, Professionals, HNIs & Companies Across India. Grow Your Business 10X Faster! 💼
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center lg:justify-start pt-2 md:pt-4">
              <Button 
                size="lg" 
                className="text-base md:text-lg px-6 md:px-8 group shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all"
                data-testid="button-buy-now-hero"
              >
                🎉 Get Instant Access Now
                <ArrowRight className="ml-2 w-4 md:w-5 h-4 md:h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="text-base md:text-lg px-6 md:px-8 border-2"
                data-testid="button-view-samples"
              >
                📊 View Samples
              </Button>
            </div>
            
            <div className="flex flex-wrap gap-3 md:gap-4 justify-center lg:justify-start pt-4 md:pt-6 text-xs md:text-sm">
              <div className="flex items-center gap-2 bg-card px-3 py-2 rounded-full border border-card-border shadow-sm">
                <CheckCircle className="w-4 md:w-5 h-4 md:h-5 text-primary flex-shrink-0" />
                <span className="font-medium">110Cr+ Verified</span>
              </div>
              <div className="flex items-center gap-2 bg-card px-3 py-2 rounded-full border border-card-border shadow-sm">
                <CheckCircle className="w-4 md:w-5 h-4 md:h-5 text-primary flex-shrink-0" />
                <span className="font-medium">⚡ Instant Download</span>
              </div>
              <div className="flex items-center gap-2 bg-card px-3 py-2 rounded-full border border-card-border shadow-sm">
                <CheckCircle className="w-4 md:w-5 h-4 md:h-5 text-primary flex-shrink-0" />
                <span className="font-medium">📊 Excel Ready</span>
              </div>
            </div>
          </div>
          
          {/* Hero Image */}
          <div className="relative animate-in fade-in slide-in-from-right-4 duration-1000 delay-300">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-lg blur-2xl" />
              <img 
                src={heroImage} 
                alt="All India Latest Database - Instant Access" 
                className="w-full h-auto rounded-lg relative z-10 shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import heroBanner from "@assets/20251015_0343_India Database Hero Banner_simple_compose_01k7jcfbrrfx8rk51eq1dczkwj_1760481831658.png";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function VideoSection() {
  return (
    <section className="w-full py-12 md:py-20 bg-muted/30">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-8 md:mb-12">
          <div className="inline-block mb-4">
            <span className="text-primary text-sm font-semibold bg-primary/10 px-4 py-2 rounded-full">🎥 SEE IT IN ACTION</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Discover India's Most Powerful{" "}
            <span className="text-primary">Business Database!</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
            110+ Crore verified contacts across 140+ categories. Everything you need to scale your business across India! 🚀
          </p>
        </div>
        
        {/* Hero Banner Image with Play Button Overlay */}
        <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl border border-card-border group cursor-pointer">
          <img 
            src={heroBanner} 
            alt="All India Database Overview" 
            className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex items-center justify-center">
            <div className="transform transition-all duration-300 group-hover:scale-110">
              <div className="w-16 h-16 md:w-24 md:h-24 bg-primary rounded-full flex items-center justify-center shadow-2xl">
                <Play className="w-8 h-8 md:w-12 md:h-12 text-primary-foreground ml-1" fill="currentColor" />
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid Below Banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 md:mt-12">
          <div className="bg-card p-4 md:p-6 rounded-xl border border-card-border text-center">
            <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary mb-1">110Cr+</div>
            <div className="text-xs md:text-sm text-muted-foreground">Verified Contacts</div>
          </div>
          <div className="bg-card p-4 md:p-6 rounded-xl border border-card-border text-center">
            <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary mb-1">140+</div>
            <div className="text-xs md:text-sm text-muted-foreground">Categories</div>
          </div>
          <div className="bg-card p-4 md:p-6 rounded-xl border border-card-border text-center">
            <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary mb-1">All States</div>
            <div className="text-xs md:text-sm text-muted-foreground">Pan India</div>
          </div>
          <div className="bg-card p-4 md:p-6 rounded-xl border border-card-border text-center">
            <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary mb-1">Instant</div>
            <div className="text-xs md:text-sm text-muted-foreground">Download</div>
          </div>
        </div>

        {/* CTA Below */}
        <div className="mt-8 md:mt-12 text-center">
          <p className="text-base md:text-lg text-muted-foreground mb-4">
            Ready to unlock unlimited business opportunities across India?
          </p>
          <Button size="lg" className="text-base md:text-lg px-8 md:px-10 shadow-lg">
            🎉 Get Your Database Now
          </Button>
        </div>
      </div>
    </section>
  );
}
        
        {/* YouTube Video Embed Placeholder */}
        <div className="relative w-full aspect-video bg-gradient-to-br from-muted to-muted/50 rounded-xl overflow-hidden shadow-2xl border border-card-border">
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-primary rounded-full flex items-center justify-center shadow-lg">
              <svg className="w-8 h-8 md:w-10 md:h-10 text-primary-foreground ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
              </svg>
            </div>
            <div className="text-center">
              <h3 className="text-lg md:text-xl font-bold text-foreground mb-2">Watch Product Demo</h3>
              <p className="text-sm md:text-base text-muted-foreground">See how easy it is to access and use our database</p>
            </div>
            <div className="text-xs md:text-sm text-muted-foreground bg-card px-3 md:px-4 py-2 rounded-full border border-card-border">
              Your YouTube Video URL Here
            </div>
          </div>
          {/* Replace with actual YouTube embed:
          <iframe 
            className="w-full h-full" 
            src="https://www.youtube.com/embed/YOUR_VIDEO_ID" 
            title="Product Demo" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
          ></iframe>
          */}
        </div>

        {/* CTA Below Video */}
        <div className="mt-8 md:mt-12 text-center">
          <p className="text-base md:text-lg text-muted-foreground mb-4">
            Ready to transform your business with verified data?
          </p>
          <button 
            className="bg-primary text-primary-foreground px-6 md:px-8 py-3 md:py-4 rounded-lg font-semibold text-base md:text-lg hover-elevate active-elevate-2 transition-all shadow-lg"
            data-testid="button-get-access-video"
          >
            Get Instant Access Now →
          </button>
        </div>
      </div>
    </section>
  );
}

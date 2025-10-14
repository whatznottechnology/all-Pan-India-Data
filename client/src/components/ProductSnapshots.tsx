import profesionalIcons from "@assets/Generated Image October 15, 2025 - 3_37AM_1760481831659.png";
import marketingViz from "@assets/Generated Image October 15, 2025 - 3_36AM_1760481831659.png";
import growthChart from "@assets/Generated Image October 15, 2025 - 3_33AM_1760481831660.png";
import indiaNetworkMap from "@assets/Generated Image October 15, 2025 - 3_32AM_1760481831661.png";
import excelPreview1 from "@assets/Generated Image October 15, 2025 - 3_29AM_1760481831662.png";
import excelPreview2 from "@assets/Generated Image October 15, 2025 - 3_28AM_1760481831662.png";
import { Card } from "@/components/ui/card";
import { useEffect, useRef, useState } from "react";

export default function ProductSnapshots() {
  const parallaxRef = useRef<HTMLDivElement>(null);
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (parallaxRef.current) {
        const rect = parallaxRef.current.getBoundingClientRect();
        const scrollProgress = -rect.top / (rect.height + window.innerHeight);
        setOffsetY(scrollProgress * 300); // Adjust speed by changing multiplier
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="w-full py-12 md:py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-8 md:mb-12">
          <div className="inline-block mb-4">
            <span className="text-primary text-sm font-semibold bg-primary/10 px-4 py-2 rounded-full">📸 PRODUCT PREVIEW</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Sneak Peek Into Your{" "}
            <span className="text-primary">Database Treasure!</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            See exactly what you'll get! Clean, organized, and ready-to-use data that will transform your business outreach. 🎯
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {/* Professional Icons */}
          <Card className="p-6 hover:shadow-lg transition-shadow">
            <img 
              src={profesionalIcons} 
              alt="Professional Icons" 
              className="w-full aspect-video object-cover rounded-lg mb-4"
            />
            <h3 className="text-lg font-semibold mb-2">Professional Categories</h3>
            <p className="text-sm text-muted-foreground">Visual representations of different professional categories</p>
          </Card>

          {/* Marketing Visualization */}
          <Card className="p-6 hover:shadow-lg transition-shadow">
            <img 
              src={marketingViz} 
              alt="Marketing Visualization" 
              className="w-full aspect-video object-cover rounded-lg mb-4"
            />
            <h3 className="text-lg font-semibold mb-2">Marketing Analytics</h3>
            <p className="text-sm text-muted-foreground">Charts and graphs showing market penetration data</p>
          </Card>

          {/* Growth Chart */}
          <Card className="p-6 hover:shadow-lg transition-shadow">
            <img 
              src={growthChart} 
              alt="Growth Chart" 
              className="w-full aspect-video object-cover rounded-lg mb-4"
            />
            <h3 className="text-lg font-semibold mb-2">Growth Analytics</h3>
            <p className="text-sm text-muted-foreground">Visual representation of business growth potential</p>
          </Card>
        </div>

        {/* India Network Map Section with Parallax */}
        <div 
          ref={parallaxRef}
          className="relative mb-12 overflow-hidden rounded-2xl min-h-[600px] md:min-h-[700px]"
        >
          {/* Parallax Background - moves slower on scroll */}
          <div 
            className="absolute inset-0 w-full h-full"
            style={{
              backgroundImage: `url(${indiaNetworkMap})`,
              backgroundPosition: 'center',
              backgroundSize: 'cover',
              backgroundRepeat: 'no-repeat',
              transform: `translateY(${offsetY}px)`,
              transition: 'transform 0.1s ease-out',
              willChange: 'transform',
            }}
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
          
          {/* Content - scrolls normally */}
          <div className="relative z-10 p-8 md:p-12 lg:p-16 text-center flex flex-col justify-center min-h-[600px] md:min-h-[700px]">
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-white drop-shadow-2xl animate-in fade-in duration-700">
              🗺️ Complete Pan-India Coverage
            </h3>
            <p className="text-lg md:text-xl lg:text-2xl text-white/95 mb-12 max-w-4xl mx-auto drop-shadow-lg animate-in fade-in duration-700 delay-200">
              From bustling metros to remote villages - access verified contacts from every corner of India! 
            </p>
            
            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto">
              <div className="bg-white/15 backdrop-blur-lg p-6 md:p-8 rounded-2xl border border-white/30 shadow-2xl hover:bg-white/25 hover:scale-105 transition-all duration-300">
                <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2 drop-shadow-lg">28+</div>
                <div className="text-sm md:text-base text-white/90 font-medium">States</div>
              </div>
              <div className="bg-white/15 backdrop-blur-lg p-6 md:p-8 rounded-2xl border border-white/30 shadow-2xl hover:bg-white/25 hover:scale-105 transition-all duration-300">
                <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2 drop-shadow-lg">8+</div>
                <div className="text-sm md:text-base text-white/90 font-medium">Union Territories</div>
              </div>
              <div className="bg-white/15 backdrop-blur-lg p-6 md:p-8 rounded-2xl border border-white/30 shadow-2xl hover:bg-white/25 hover:scale-105 transition-all duration-300">
                <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2 drop-shadow-lg">700+</div>
                <div className="text-sm md:text-base text-white/90 font-medium">Districts</div>
              </div>
              <div className="bg-white/15 backdrop-blur-lg p-6 md:p-8 rounded-2xl border border-white/30 shadow-2xl hover:bg-white/25 hover:scale-105 transition-all duration-300">
                <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2 drop-shadow-lg">110Cr+</div>
                <div className="text-sm md:text-base text-white/90 font-medium">Records</div>
              </div>
            </div>
          </div>
        </div>

        {/* Excel Preview Section */}
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="p-6">
            <img 
              src={excelPreview1} 
              alt="Excel Database Format Preview" 
              className="w-full aspect-video object-cover rounded-lg mb-4"
            />
            <h3 className="text-xl font-semibold mb-2">📊 Excel Preview 1</h3>
            <p className="text-muted-foreground mb-4">Clean, organized data with proper headers and formatting</p>
            <ul className="space-y-2 text-sm">
              <li>• Contact Numbers</li>
              <li>• Company Names</li>
              <li>• Geographic Locations</li>
              <li>• Industry Categories</li>
            </ul>
          </Card>

          <Card className="p-6">
            <img 
              src={excelPreview2} 
              alt="Excel Database Categories Preview" 
              className="w-full aspect-video object-cover rounded-lg mb-4"
            />
            <h3 className="text-xl font-semibold mb-2">📊 Excel Preview 2</h3>
            <p className="text-muted-foreground mb-4">Categorized and segmented for easy filtering</p>
            <ul className="space-y-2 text-sm">
              <li>• Professional Categories</li>
              <li>• Business Types</li>
              <li>• Contact Details</li>
              <li>• Verification Status</li>
            </ul>
          </Card>
        </div>
      </div>
    </section>
  );
}
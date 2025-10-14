import profesionalIcons from "@assets/Generated Image October 15, 2025 - 3_37AM_1760481831659.png";
import marketingViz from "@assets/Generated Image October 15, 2025 - 3_36AM_1760481831659.png";
import growthChart from "@assets/Generated Image October 15, 2025 - 3_33AM_1760481831660.png";
import indiaNetworkMap from "@assets/Generated Image October 15, 2025 - 3_32AM_1760481831661.png";
import excelPreview1 from "@assets/Generated Image October 15, 2025 - 3_29AM_1760481831662.png";
import excelPreview2 from "@assets/Generated Image October 15, 2025 - 3_28AM_1760481831662.png";
import { Card } from "@/components/ui/card";

export default function ProductSnapshots() {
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
        </div>

        {/* Professional Categories Icons */}
        <div className="mb-12 md:mb-16">
          <Card className="p-6 md:p-8 overflow-hidden">
            <h3 className="text-xl md:text-2xl font-bold text-foreground mb-4 text-center">
              140+ Professional Categories Available
            </h3>
            <img 
              src={profesionalIcons} 
              alt="Professional Categories - Doctors, Lawyers, Businessmen, Teachers & More" 
              className="w-full h-auto"
            />
          </Card>
        </div>

        {/* Two Column Layout */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-12 md:mb-16">
          <Card className="p-4 md:p-6 hover-elevate transition-all">
            <img 
              src={marketingViz} 
              alt="Marketing Analytics & Data Visualization" 
              className="w-full h-auto rounded-lg mb-4"
            />
            <h4 className="text-lg md:text-xl font-bold text-foreground mb-2">Marketing Intelligence</h4>
            <p className="text-sm md:text-base text-muted-foreground">
              Powerful data visualization for targeted marketing campaigns
            </p>
          </Card>

          <Card className="p-4 md:p-6 hover-elevate transition-all">
            <img 
              src={growthChart} 
              alt="Business Growth Analytics" 
              className="w-full h-auto rounded-lg mb-4"
            />
            <h4 className="text-lg md:text-xl font-bold text-foreground mb-2">Track Your Growth</h4>
            <p className="text-sm md:text-base text-muted-foreground">
              Monitor ROI and business expansion with verified data
            </p>
          </Card>
        </div>

        {/* India Network Map - Full Width */}
        <div className="mb-12 md:mb-16">
          <Card className="p-6 md:p-8 bg-gradient-to-br from-card to-muted/50">
            <h3 className="text-xl md:text-2xl font-bold text-foreground mb-4 text-center">
              Complete India Coverage - Every State, Every District
            </h3>
            <img 
              src={indiaNetworkMap} 
              alt="Pan India Network Coverage Map" 
              className="w-full h-auto rounded-lg"
            />
            <div className="mt-4 md:mt-6 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 text-center">
              <div className="bg-background p-3 md:p-4 rounded-lg">
                <div className="text-2xl md:text-3xl font-bold text-primary">28+</div>
                <div className="text-xs md:text-sm text-muted-foreground">States</div>
              </div>
              <div className="bg-background p-3 md:p-4 rounded-lg">
                <div className="text-2xl md:text-3xl font-bold text-primary">700+</div>
                <div className="text-xs md:text-sm text-muted-foreground">Districts</div>
              </div>
              <div className="bg-background p-3 md:p-4 rounded-lg">
                <div className="text-2xl md:text-3xl font-bold text-primary">140+</div>
                <div className="text-xs md:text-sm text-muted-foreground">Categories</div>
              </div>
              <div className="bg-background p-3 md:p-4 rounded-lg">
                <div className="text-2xl md:text-3xl font-bold text-primary">110Cr+</div>
                <div className="text-xs md:text-sm text-muted-foreground">Records</div>
              </div>
            </div>
          </Card>
        </div>

        {/* Excel Previews */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          <Card className="p-4 md:p-6 hover-elevate transition-all">
            <img 
              src={excelPreview1} 
              alt="Excel Database Format Preview" 
              className="w-full h-auto rounded-lg mb-4"
            />
            <h4 className="text-lg md:text-xl font-bold text-foreground mb-2">Ready-to-Use Excel Format</h4>
            <p className="text-sm md:text-base text-muted-foreground">
              Clean, organized data in Excel - import directly to your CRM
            </p>
          </Card>

          <Card className="p-4 md:p-6 hover-elevate transition-all">
            <img 
              src={excelPreview2} 
              alt="Categorized Database Preview" 
              className="w-full h-auto rounded-lg mb-4"
            />
            <h4 className="text-lg md:text-xl font-bold text-foreground mb-2">Perfectly Categorized</h4>
            <p className="text-sm md:text-base text-muted-foreground">
              Every record sorted by category, state, and business type
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}

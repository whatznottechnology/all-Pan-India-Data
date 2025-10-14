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
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground">
                140+ Professional{" "}
                <span className="text-primary">Categories Available</span>
              </h3>
              <p className="text-base md:text-lg text-muted-foreground">
                Access verified contacts across every major professional category in India
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-card p-4 rounded-lg border border-card-border hover-elevate">
                  <div className="text-xl font-bold text-primary mb-1">Medical</div>
                  <p className="text-sm text-muted-foreground">Doctors, Hospitals, Clinics</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-card-border hover-elevate">
                  <div className="text-xl font-bold text-primary mb-1">Legal</div>
                  <p className="text-sm text-muted-foreground">Lawyers, Advocates, Judges</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-card-border hover-elevate">
                  <div className="text-xl font-bold text-primary mb-1">Business</div>
                  <p className="text-sm text-muted-foreground">CEOs, CFOs, Entrepreneurs</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-card-border hover-elevate">
                  <div className="text-xl font-bold text-primary mb-1">Education</div>
                  <p className="text-sm text-muted-foreground">Teachers, Professors, Institutes</p>
                </div>
              </div>
              <button 
                className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover-elevate active-elevate-2 transition-all shadow-lg inline-flex items-center gap-2"
                data-testid="button-view-categories"
              >
                View All Categories →
              </button>
            </div>
            <div className="relative">
              <img 
                src={profesionalIcons} 
                alt="Professional Categories - Doctors, Lawyers, Businessmen, Teachers & More" 
                className="w-full max-w-md mx-auto h-auto rounded-lg"
              />
            </div>
          </div>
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

        {/* India Network Map - Parallax Section */}
        <div className="mb-12 md:mb-16">
          <div className="relative overflow-hidden rounded-2xl" style={{ minHeight: '500px' }}>
            {/* Parallax Background */}
            <div 
              className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-800"
              style={{
                backgroundImage: `url(${indiaNetworkMap})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundAttachment: 'fixed'
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-black/70 to-black/50" />
            </div>
            
            {/* Content Overlay */}
            <div className="relative z-10 p-6 md:p-12 text-white">
              <div className="max-w-4xl mx-auto text-center space-y-6">
                <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold">
                  Complete India Coverage - Every State, Every District
                </h3>
                <p className="text-base md:text-lg text-gray-200">
                  Nationwide reach with verified data from Kashmir to Kanyakumari
                </p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                  <div className="bg-white/10 backdrop-blur-md p-4 rounded-lg border border-white/20">
                    <div className="text-3xl md:text-4xl font-bold text-primary">28+</div>
                    <div className="text-sm text-gray-200">States</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md p-4 rounded-lg border border-white/20">
                    <div className="text-3xl md:text-4xl font-bold text-primary">700+</div>
                    <div className="text-sm text-gray-200">Districts</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md p-4 rounded-lg border border-white/20">
                    <div className="text-3xl md:text-4xl font-bold text-primary">140+</div>
                    <div className="text-sm text-gray-200">Categories</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md p-4 rounded-lg border border-white/20">
                    <div className="text-3xl md:text-4xl font-bold text-primary">110Cr+</div>
                    <div className="text-sm text-gray-200">Records</div>
                  </div>
                </div>

                <div className="pt-6">
                  <button 
                    className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-bold text-lg hover-elevate active-elevate-2 transition-all shadow-xl inline-flex items-center gap-2"
                    data-testid="button-get-database-coverage"
                  >
                    🚀 Get Complete Database Now
                  </button>
                </div>
              </div>
            </div>
          </div>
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

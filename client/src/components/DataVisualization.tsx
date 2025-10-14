import indiaMapImage from "@assets/Generated Image October 15, 2025 - 3_39AM_1760481831658.png";
import dataPortalImage from "@assets/20251015_0328_Digital Data Portal_simple_compose_01k7jbmdbse7wvcs62v7009208_1760481831661.png";

export default function DataVisualization() {
  return (
    <section className="w-full py-12 md:py-20 bg-gradient-to-br from-accent/5 via-background to-primary/5">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* India Map Visualization */}
          <div className="relative group">
            <div className="absolute inset-0 bg-primary/10 rounded-2xl blur-2xl group-hover:blur-3xl transition-all" />
            <img 
              src={indiaMapImage} 
              alt="All India Coverage Map" 
              className="w-full h-auto rounded-2xl relative z-10 shadow-2xl"
            />
          </div>

          <div className="space-y-6">
            <div className="inline-block">
              <span className="text-primary text-sm font-semibold bg-primary/10 px-4 py-2 rounded-full">🗺️ PAN INDIA COVERAGE</span>
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground">
              Complete Coverage Across{" "}
              <span className="text-primary">Every State! 🇮🇳</span>
            </h2>
            <p className="text-base md:text-lg text-muted-foreground">
              From Kashmir to Kanyakumari, Gujarat to Assam – our database spans the entire nation! Access verified contacts from every corner of India. 📍
            </p>
            <div className="grid grid-cols-2 gap-3 md:gap-4 pt-4">
              <div className="bg-card p-3 md:p-4 rounded-lg border border-card-border">
                <div className="text-2xl md:text-3xl font-bold text-primary">28+</div>
                <div className="text-xs md:text-sm text-muted-foreground">States Covered</div>
              </div>
              <div className="bg-card p-3 md:p-4 rounded-lg border border-card-border">
                <div className="text-2xl md:text-3xl font-bold text-primary">140+</div>
                <div className="text-xs md:text-sm text-muted-foreground">Categories</div>
              </div>
            </div>
          </div>
        </div>

        {/* Data Portal Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mt-20">
          <div className="space-y-6 order-2 lg:order-1">
            <div className="inline-block">
              <span className="text-primary text-sm font-semibold bg-primary/10 px-4 py-2 rounded-full">📊 EXCEL READY</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Clean, Formatted &{" "}
              <span className="text-primary">Ready to Use! 📈</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              No messy data or duplicates! Get professionally formatted Excel files that integrate seamlessly with your CRM, marketing tools, and business systems. 💼
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                </div>
                <span className="text-foreground">✅ No duplicate entries</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                </div>
                <span className="text-foreground">✅ Properly categorized & segmented</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                </div>
                <span className="text-foreground">✅ Verified & updated data</span>
              </li>
            </ul>
          </div>

          <div className="relative group order-1 lg:order-2">
            <div className="absolute inset-0 bg-primary/10 rounded-2xl blur-2xl group-hover:blur-3xl transition-all" />
            <img 
              src={dataPortalImage} 
              alt="Data Portal Preview" 
              className="w-full h-auto rounded-2xl relative z-10 shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

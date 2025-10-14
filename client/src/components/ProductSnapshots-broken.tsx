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
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            See exactly what you'll get! Clean, organized, and ready-to-use data that will transform your business outreach. 🎯
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {/* Professional Icons */}
          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="aspect-video bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg mb-4 flex items-center justify-center">
              <Users className="w-16 h-16 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Professional Icons</h3>
            <p className="text-sm text-muted-foreground">Visual representations of different professional categories</p>
          </Card>

          {/* Marketing Visualization */}
          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="aspect-video bg-gradient-to-br from-accent/10 to-secondary/10 rounded-lg mb-4 flex items-center justify-center">
              <TrendingUp className="w-16 h-16 text-accent" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Marketing Visualization</h3>
            <p className="text-sm text-muted-foreground">Charts and graphs showing market penetration</p>
          </Card>

          {/* Growth Chart */}
          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="aspect-video bg-gradient-to-br from-secondary/10 to-primary/10 rounded-lg mb-4 flex items-center justify-center">
              <TrendingUp className="w-16 h-16 text-secondary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Growth Chart</h3>
            <p className="text-sm text-muted-foreground">Visual representation of business growth potential</p>
          </Card>
        </div>

        {/* India Network Map Section */}
        <div className="relative mb-12">
          <Card className="p-8 text-center">
            <div className="h-64 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center mb-6">
              <div className="text-center">
                <Globe className="w-20 h-20 text-primary mx-auto mb-4" />
                <div className="text-2xl font-bold text-foreground">India Network Map</div>
                <div className="text-muted-foreground">Complete coverage across all states</div>
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-4">🗺️ Complete Pan-India Coverage</h3>
            <p className="text-lg text-muted-foreground mb-6">
              From bustling metros to remote villages - access verified contacts from every corner of India! 
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="bg-muted p-4 rounded-lg">
                <div className="text-2xl font-bold text-primary">28+</div>
                <div className="text-sm text-muted-foreground">States</div>
              </div>
              <div className="bg-muted p-4 rounded-lg">
                <div className="text-2xl font-bold text-primary">8+</div>
                <div className="text-sm text-muted-foreground">Union Territories</div>
              </div>
              <div className="bg-muted p-4 rounded-lg">
                <div className="text-2xl font-bold text-primary">700+</div>
                <div className="text-sm text-muted-foreground">Districts</div>
              </div>
              <div className="bg-muted p-4 rounded-lg">
                <div className="text-2xl font-bold text-primary">110Cr+</div>
                <div className="text-sm text-muted-foreground">Records</div>
              </div>
            </div>
          </Card>
        </div>

        {/* Excel Preview Section */}
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="p-6">
            <div className="aspect-video bg-gradient-to-br from-green-100 to-green-200 rounded-lg mb-4 flex items-center justify-center">
              <FileSpreadsheet className="w-16 h-16 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">📊 Excel Preview 1</h3>
            <p className="text-muted-foreground mb-4">Clean, organized data with proper headers and formatting</p>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" />
                <span>Contact Numbers</span>
              </li>
              <li className="flex items-center gap-2">
                <Building className="w-4 h-4 text-primary" />
                <span>Company Names</span>
              </li>
              <li className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-primary" />
                <span>Locations</span>
              </li>
            </ul>
          </Card>

          <Card className="p-6">
            <div className="aspect-video bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg mb-4 flex items-center justify-center">
              <FileSpreadsheet className="w-16 h-16 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">📊 Excel Preview 2</h3>
            <p className="text-muted-foreground mb-4">Categorized and segmented for easy filtering</p>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Users className="w-4 h-4 text-primary" />
                <span>Professional Categories</span>
              </li>
              <li className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-primary" />
                <span>Business Types</span>
              </li>
              <li className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-primary" />
                <span>Geographic Data</span>
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </section>
  );
}
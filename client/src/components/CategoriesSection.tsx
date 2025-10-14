import { Building2, Users, Briefcase, Car, Globe, Home, Factory, Paintbrush, Phone, TrendingUp, Calculator, Crown, Stethoscope, FlaskConical, Building, GraduationCap, CalendarDays, Ship, Sparkles, Backpack, CreditCard, MapPin, Camera, Laptop, Hotel, Database, HomeIcon, LineChart, School, ShoppingCart } from "lucide-react";
import { Card } from "@/components/ui/card";

const categories = [
  { icon: Building2, name: "B2B | B2C | Companies Database" },
  { icon: Briefcase, name: "Lawyers / Advocates / Legal Firms" },
  { icon: Globe, name: "Website Owners / Domain Holders" },
  { icon: Car, name: "Car Owners / Vehicle Database" },
  { icon: Users, name: "NRIs / Foreign Nationals" },
  { icon: Home, name: "Real Estate Leads / Property Buyers" },
  { icon: TrendingUp, name: "HNIs / High-Income Professionals" },
  { icon: Factory, name: "Manufacturing / Industrial Units" },
  { icon: Paintbrush, name: "Architects / Interior Designers" },
  { icon: Phone, name: "BPO / Call Centres / KPO" },
  { icon: Crown, name: "CEO / CFO / CMO / CTO / Directors" },
  { icon: Calculator, name: "CA / CS / Investors / Traders" },
  { icon: Building, name: "Startups / SMEs / MSMEs" },
  { icon: Stethoscope, name: "Doctors / Hospitals / Clinics" },
  { icon: FlaskConical, name: "Pharma / Chemical Companies" },
  { icon: GraduationCap, name: "Teachers / Professors / Students" },
  { icon: CalendarDays, name: "Event Organisers / Wedding Planners" },
  { icon: Ship, name: "Exporters / Importers / Traders" },
  { icon: Sparkles, name: "Beauty Parlours / Salons / SPA" },
  { icon: Backpack, name: "Job Seekers / Freelancers" },
  { icon: CreditCard, name: "Credit Card / Debit Card Holders" },
  { icon: MapPin, name: "State-Wise / City-Wise Database" },
  { icon: Camera, name: "Photography / Videography Studios" },
  { icon: Laptop, name: "IT Companies / Software Firms" },
  { icon: Hotel, name: "Hotels / Restaurants / Cafes / Bars" },
  { icon: Database, name: "Banking / Financial Database" },
  { icon: HomeIcon, name: "Real Estate Agents / Brokers" },
  { icon: LineChart, name: "Demat / Share Market Investors" },
  { icon: School, name: "Schools / Colleges / Universities" },
  { icon: ShoppingCart, name: "E-commerce / Online Shoppers" },
  { icon: Users, name: "Government Officials / PSU" },
  { icon: Briefcase, name: "Consultants / Advisory Services" },
];

const benefits = [
  "Unparalleled Reach (PAN India)",
  "Diverse Audience Targeting",
  "Cost-Effective Lead Generation",
  "Instant Download & Time-Saving",
  "High Accuracy, Clean Data",
  "Business Expansion",
  "Ease of Access"
];

export default function CategoriesSection() {
  return (
    <section id="features" className="w-full py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-12">
          <div className="inline-block mb-4">
            <span className="text-primary text-sm font-semibold bg-primary/10 px-4 py-2 rounded-full">✨ 140+ CATEGORIES</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Every Business You Need, 
            <span className="text-primary"> In One Place! 📦</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            From lawyers to CEOs, car owners to real estate agents – we've got everyone covered! 🎯
          </p>
        </div>
        
        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-16">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card 
                key={index} 
                className="p-4 hover-elevate active-elevate-2 transition-all cursor-pointer"
                data-testid={`card-category-${index}`}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-md">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-sm font-medium text-card-foreground">{category.name}</span>
                </div>
              </Card>
            );
          })}
        </div>
        
        {/* Benefits */}
        <div className="mt-12">
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-8">Benefits of Our Database</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div 
                key={index} 
                className="flex items-start gap-3 p-4 rounded-lg bg-muted/50"
                data-testid={`benefit-${index}`}
              >
                <div className="mt-1">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                </div>
                <p className="text-base font-medium text-foreground">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

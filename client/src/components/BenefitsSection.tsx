import { CheckCircle, FileCheck, Database, Target } from "lucide-react";
import { Card } from "@/components/ui/card";

const benefits = [
  {
    icon: FileCheck,
    title: "High Accuracy, Clean, Formatted Database",
    description: "Every entry is verified and properly formatted for immediate use"
  },
  {
    icon: CheckCircle,
    title: "No Duplicate or Repeat Entries",
    description: "Clean data with no duplicates, saving you time and effort"
  },
  {
    icon: Target,
    title: "Multiple Categories & Segments",
    description: "Target specific audiences with 140+ categorized segments"
  },
  {
    icon: Database,
    title: "Excel Format Ready",
    description: "Easy to import and integrate with your existing systems"
  }
];

export default function BenefitsSection() {
  return (
    <section className="w-full py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            What You'll Receive
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Premium quality database designed for your marketing success
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <Card 
                key={index} 
                className="p-6 hover-elevate active-elevate-2 transition-all"
                data-testid={`card-benefit-${index}`}
              >
                <div className="mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <h3 className="text-lg font-bold mb-2 text-foreground">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

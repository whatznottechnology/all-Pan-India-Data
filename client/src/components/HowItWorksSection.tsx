import { CreditCard, Download, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const steps = [
  {
    icon: CreditCard,
    title: "Complete Your Payment",
    description: "Secure payment process with multiple payment options available"
  },
  {
    icon: Download,
    title: "Download Starts Immediately",
    description: "Instant access to your database via Google Drive link"
  },
  {
    icon: Mail,
    title: "Receive Confirmation Email",
    description: "Get detailed email with download link and access instructions"
  }
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="w-full py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-12">
          <div className="inline-block mb-4">
            <span className="text-primary text-sm font-semibold bg-primary/10 px-4 py-2 rounded-full">⚡ SUPER FAST</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Get Your Database in{" "}
            <span className="text-primary">3 Easy Steps! 🎯</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            No waiting, no hassle – just instant access to power-packed data! ⚡
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card 
                key={index} 
                className="p-8 text-center hover-elevate transition-all"
                data-testid={`card-step-${index}`}
              >
                <div className="mb-6 flex justify-center">
                  <div className="relative">
                    <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
                      <Icon className="w-10 h-10 text-primary" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-sm">
                      {index + 1}
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </Card>
            );
          })}
        </div>
        
        <div className="text-center">
          <Button 
            size="lg" 
            className="text-lg px-8"
            data-testid="button-download-instant"
          >
            Download Now – Instant Access
          </Button>
        </div>
      </div>
    </section>
  );
}

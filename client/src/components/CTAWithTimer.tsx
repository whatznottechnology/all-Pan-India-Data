import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import CountdownTimer from "./CountdownTimer";

interface CTAWithTimerProps {
  title: string;
  subtitle?: string;
  buttonText?: string;
  variant?: "primary" | "secondary";
}

export default function CTAWithTimer({ 
  title, 
  subtitle = "Limited time offer - Act fast!", 
  buttonText = "Get Instant Access Now",
  variant = "primary" 
}: CTAWithTimerProps) {
  return (
    <section className={`w-full py-12 md:py-16 ${variant === "primary" ? "bg-gradient-to-br from-primary/10 via-background to-accent/10" : "bg-muted/30"}`}>
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center space-y-6">
          <div className="flex justify-center">
            <CountdownTimer />
          </div>
          
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground">
            {title}
          </h3>
          
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            {subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button 
              size="lg" 
              className="text-lg px-8 group shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all"
              data-testid="button-cta-timer"
            >
              {buttonText}
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <p className="text-sm text-muted-foreground">
              ✓ Instant Download • ✓ Lifetime Access • ✓ No Subscription
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check, Shield, Download, HeadphonesIcon } from "lucide-react";
import boxImage from "@assets/20251015_0324_India Database Box Mockup_simple_compose_01k7jbdfvwe0qtx9szt3e3dhsw_1760480945204.png";

export default function PricingSection() {
  return (
    <section id="pricing" className="w-full py-16 md:py-24 bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-12">
          <div className="inline-block mb-4">
            <span className="text-primary text-sm font-semibold bg-primary/10 px-4 py-2 rounded-full">💰 BEST VALUE</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Invest Once,{" "}
            <span className="text-primary">Benefit Forever! 💎</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            One-time payment • Lifetime access • Unlimited possibilities 🚀
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <Card className="p-8 md:p-12">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="order-2 lg:order-1">
                <img 
                  src={boxImage} 
                  alt="All India Database Package" 
                  className="w-full h-auto"
                />
              </div>
              
              <div className="order-1 lg:order-2 space-y-6">
                <div>
                  <div className="text-5xl font-bold text-foreground mb-2">
                    ₹<span data-testid="text-price">XX,XXX</span>
                  </div>
                  <p className="text-muted-foreground">One-time payment • Lifetime access</p>
                </div>
                
                <ul className="space-y-3">
                  {[
                    "110Cr+ Verified Database",
                    "140+ Categories",
                    "Instant Download",
                    "Excel Format",
                    "No Duplicates",
                    "Updated 2025"
                  ].map((feature, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <Check className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="space-y-3 pt-4">
                  <Button 
                    size="lg" 
                    className="w-full text-lg"
                    data-testid="button-buy-now-pricing"
                  >
                    Buy Now
                  </Button>
                  <p className="text-sm text-muted-foreground text-center">
                    Secure payment • Instant delivery
                  </p>
                </div>
              </div>
            </div>
          </Card>
          
          {/* Trust Indicators */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="flex items-center gap-3 justify-center p-4">
              <Shield className="w-8 h-8 text-primary" />
              <div>
                <div className="font-semibold text-foreground">Secure Payment</div>
                <div className="text-sm text-muted-foreground">100% Safe & Secure</div>
              </div>
            </div>
            <div className="flex items-center gap-3 justify-center p-4">
              <Download className="w-8 h-8 text-primary" />
              <div>
                <div className="font-semibold text-foreground">Instant Access</div>
                <div className="text-sm text-muted-foreground">Download Immediately</div>
              </div>
            </div>
            <div className="flex items-center gap-3 justify-center p-4">
              <HeadphonesIcon className="w-8 h-8 text-primary" />
              <div>
                <div className="font-semibold text-foreground">24/7 Support</div>
                <div className="text-sm text-muted-foreground">We're Here to Help</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

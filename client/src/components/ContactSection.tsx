import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MessageCircle } from "lucide-react";

export default function ContactSection() {
  return (
    <section className="w-full py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Need Help? Contact Us!
          </h2>
          <p className="text-lg text-muted-foreground">
            Our support team is here to assist you 24/7
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="p-6 text-center hover-elevate active-elevate-2 transition-all">
            <div className="mb-4 flex justify-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <Mail className="w-8 h-8 text-primary" />
              </div>
            </div>
            <h3 className="font-semibold text-foreground mb-2">Email Us</h3>
            <p className="text-sm text-muted-foreground mb-4">support@indiadatabase.com</p>
            <Button variant="outline" size="sm" data-testid="button-email">
              Send Email
            </Button>
          </Card>
          
          <Card className="p-6 text-center hover-elevate active-elevate-2 transition-all">
            <div className="mb-4 flex justify-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <Phone className="w-8 h-8 text-primary" />
              </div>
            </div>
            <h3 className="font-semibold text-foreground mb-2">Call Us</h3>
            <p className="text-sm text-muted-foreground mb-4">+91 XXXXX XXXXX</p>
            <Button variant="outline" size="sm" data-testid="button-call">
              Call Now
            </Button>
          </Card>
          
          <Card className="p-6 text-center hover-elevate active-elevate-2 transition-all">
            <div className="mb-4 flex justify-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <MessageCircle className="w-8 h-8 text-primary" />
              </div>
            </div>
            <h3 className="font-semibold text-foreground mb-2">WhatsApp</h3>
            <p className="text-sm text-muted-foreground mb-4">Chat with us instantly</p>
            <Button variant="outline" size="sm" data-testid="button-whatsapp">
              Open Chat
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
}

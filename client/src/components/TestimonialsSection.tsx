import { Card } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

// todo: remove mock functionality
const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "Marketing Manager",
    company: "Tech Solutions Pvt Ltd",
    rating: 5,
    comment: "This database helped us reach exactly the right audience. Our B2B leads increased by 300% in just 2 months!"
  },
  {
    name: "Priya Sharma",
    role: "Business Owner",
    company: "Real Estate Agency",
    rating: 5,
    comment: "Instant access and accurate data. We found quality leads for our real estate business. Highly recommended!"
  },
  {
    name: "Amit Patel",
    role: "CEO",
    company: "Manufacturing Co.",
    rating: 5,
    comment: "The variety of categories is impressive. We could target manufacturers, exporters, and dealers all in one database."
  },
  {
    name: "Sneha Reddy",
    role: "Digital Marketer",
    company: "E-commerce Startup",
    rating: 5,
    comment: "Clean, formatted data with no duplicates. Saved us hours of data cleaning work. Worth every penny!"
  },
  {
    name: "Vikram Singh",
    role: "Sales Director",
    company: "Pharma Company",
    rating: 5,
    comment: "We targeted doctors and chemists from the database. Response rate was excellent. Very satisfied!"
  },
  {
    name: "Neha Gupta",
    role: "HR Manager",
    company: "IT Services",
    rating: 5,
    comment: "Used it for recruitment drive. Got access to job seekers and professionals database. Highly effective!"
  }
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="w-full py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-12">
          <div className="inline-block mb-4">
            <span className="text-primary text-sm font-semibold bg-primary/10 px-4 py-2 rounded-full">⭐ 5-STAR REVIEWS</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Our Happy Customers{" "}
            <span className="text-primary">Love Us! 💙</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Join 10,000+ businesses already growing with our database! 🎉
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index} 
              className="p-6 hover-elevate transition-all"
              data-testid={`card-testimonial-${index}`}
            >
              <div className="flex items-start gap-4 mb-4">
                <Avatar>
                  <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.company}</p>
                </div>
                <Quote className="w-8 h-8 text-primary/20" />
              </div>
              
              <div className="flex gap-1 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              
              <p className="text-sm text-muted-foreground">{testimonial.comment}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

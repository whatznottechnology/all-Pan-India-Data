import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "When will I receive the database?",
    answer: "You'll receive instant access to the database immediately after payment completion. The download link will be sent to your email, and you can start downloading right away via Google Drive."
  },
  {
    question: "How will I access the database?",
    answer: "After successful payment, you'll receive a confirmation email with a Google Drive link. Simply click the link and download the database files. The data is provided in Excel format for easy access and integration."
  },
  {
    question: "Is the database accurate and up-to-date?",
    answer: "Yes! Our database is updated for 2025 and contains verified, accurate information. We ensure all entries are clean, properly formatted, and free from duplicates. The data is regularly verified for accuracy."
  },
  {
    question: "What format is the database in?",
    answer: "The database is provided in Excel (.xlsx) format, making it easy to import into your CRM, marketing tools, or any other business software. It's pre-formatted and ready to use."
  },
  {
    question: "Can I use this data for marketing campaigns?",
    answer: "Absolutely! The database is specifically designed for B2B and B2C marketing campaigns. You can use it for email marketing, SMS campaigns, telemarketing, or any other business development activities."
  },
  {
    question: "Is there any refund policy?",
    answer: "Due to the digital nature of the product and instant delivery, we have a strict no-refund policy. However, we ensure the highest quality data and provide full support if you face any issues."
  },
  {
    question: "How many categories are included?",
    answer: "The database includes 140+ categories covering B2B, B2C, professionals, companies, and various industry segments. This includes lawyers, doctors, car owners, real estate, HNIs, and many more."
  },
  {
    question: "Do you provide customer support?",
    answer: "Yes! We provide 24/7 customer support via email and WhatsApp. Our team is always ready to help you with any questions or issues regarding the database."
  }
];

export default function FAQSection() {
  return (
    <section id="faq" className="w-full py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <div className="inline-block mb-4">
            <span className="text-primary text-sm font-semibold bg-primary/10 px-4 py-2 rounded-full">❓ GOT QUESTIONS?</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            We've Got{" "}
            <span className="text-primary">Answers! 💡</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to know before getting started 🚀
          </p>
        </div>
        
        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`} 
              className="bg-card border border-card-border rounded-lg px-6"
              data-testid={`accordion-faq-${index}`}
            >
              <AccordionTrigger className="text-left font-semibold text-foreground hover:text-primary">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

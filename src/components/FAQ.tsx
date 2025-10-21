import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const FAQ = () => {
  const faqs = [
    {
      question: "How can I get a quote for my business?",
      answer: "Simply contact us via call (+91-9872494516) or email (ramantripathi0707@gmail.com) with a brief about your company and support requirements. We'll analyze your needs and share a personalized quote within 24 hours."
    },
    {
      question: "What factors affect the cost of my AI agent?",
      answer: "Pricing depends on your company's scale, automation depth, language support, and integration requirements (like email, WhatsApp, or voice)."
    },
    {
      question: "How long does it take to deliver my AI agent?",
      answer: "Your personalized AI Support Agent is usually ready and integrated within 2–3 business days after booking."
    },
    {
      question: "Can I get a free demo?",
      answer: "Yes! You can experience a live demo of our Chat, Voice, and Email agents before finalizing your plan."
    },
    {
      question: "Can I upgrade or modify my plan later?",
      answer: "Absolutely. You can upgrade or add new automation features anytime as your business grows."
    }
  ];

  const handleDemoClick = () => {
    const contactSection = document.getElementById('contact');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative py-20 px-6 bg-gradient-to-b from-transparent via-secondary/5 to-transparent">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Commonly Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to know about ReplyGenie
          </p>
        </div>

        <div className="animate-fade-in-up">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card/50 backdrop-blur-sm border border-primary/20 rounded-xl px-6 hover:border-primary/50 transition-all duration-300 hover:glow"
              >
                <AccordionTrigger className="text-left text-lg font-semibold hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="text-center mt-12 animate-fade-in-up">
          <Button
            size="lg"
            onClick={handleDemoClick}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg font-semibold glow"
          >
            Book a Free Demo →
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;

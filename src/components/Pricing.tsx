import { Zap, RefreshCw, Handshake } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Pricing = () => {
  const features = [
    {
      icon: Zap,
      title: "Fast Delivery",
      description: "2-3 days integration"
    },
    {
      icon: RefreshCw,
      title: "Flexible Plans",
      description: "Customized for your needs"
    },
    {
      icon: Handshake,
      title: "Trusted Partner",
      description: "Transparent pricing"
    }
  ];

  const handleContactClick = () => {
    const contactSection = document.getElementById('contact');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative py-20 px-6 bg-gradient-to-b from-primary/5 via-secondary/10 to-transparent">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Flexible Pricing for Every Business
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            At ReplyGenie, pricing is fully customized based on your company's size, support requirements, and agent usage.
          </p>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mt-4">
            You can discuss your plan directly with us over a call or email to get the best deal tailored to your business.
          </p>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mt-4">
            Once confirmed, your personalized AI Support Agent will be <span className="text-primary font-semibold">delivered and integrated within 2–3 days</span> of booking.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-card/50 backdrop-blur-sm border border-primary/20 rounded-2xl p-8 hover:border-primary/50 transition-all duration-300 hover:glow animate-fade-in-up text-center"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            );
          })}
        </div>

        <div className="text-center animate-fade-in-up">
          <Button
            size="lg"
            onClick={handleContactClick}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg font-semibold glow"
          >
            Discuss Your Plan →
          </Button>
          <p className="text-sm text-muted-foreground mt-6 italic">
            *Pricing depends on project complexity, integrations, and automation depth
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;

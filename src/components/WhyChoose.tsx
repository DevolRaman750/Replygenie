import { Zap, Globe, Brain, Shield, MessageSquare, TrendingUp } from 'lucide-react';

const benefits = [
  {
    icon: Zap,
    title: 'Instant Response Time',
    description: 'Reply to customers in under 10 seconds, 24/7. Never leave them waiting.',
  },
  {
    icon: Globe,
    title: 'Multilingual Communication',
    description: 'Support customers in Hindi, English, Marathi, Gujarati, and more.',
  },
  {
    icon: MessageSquare,
    title: 'Seamless Integration',
    description: 'Works with Email, Chat, Voice — integrates with your existing systems.',
  },
  {
    icon: Brain,
    title: 'Customizable Workflows',
    description: 'Train your AI agents on your business data for perfectly accurate responses.',
  },
  {
    icon: TrendingUp,
    title: 'Helps Businesses Scale',
    description: 'Handle 10x more support requests without hiring more staff.',
  },
  {
    icon: Shield,
    title: 'Always Learning',
    description: 'AI agents continuously improve and adapt to your customer needs.',
  },
];

const WhyChoose = () => {
  return (
    <section className="relative py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why Businesses Love <span className="text-primary glow-text">ReplyGenie</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Scale your customer support effortlessly
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group bg-card border border-primary/20 rounded-2xl p-6 hover:border-primary/50 transition-all duration-300 hover:glow animate-fade-in-up hover:scale-105"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <benefit.icon className="w-6 h-6 text-primary" />
              </div>
              
              <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
              <p className="text-muted-foreground">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;

import { Button } from '@/components/ui/button';
import { ArrowDown } from 'lucide-react';

const Hero = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-20 overflow-hidden">
      <div className="max-w-5xl mx-auto text-center z-10 animate-fade-in-up">
        <div className="inline-block mb-6 px-4 py-2 rounded-full bg-secondary/50 border border-primary/30 backdrop-blur-sm">
          <span className="text-sm font-medium text-primary glow-text">
            🤖 Powered by Advanced AI
          </span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Meet ReplyGenie — Your 24/7
          <br />
          <span className="text-primary glow-text">AI Customer Support Team</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-3xl mx-auto">
          <span className="text-foreground font-semibold">Email. Chat. Voice.</span>
          <br />
          Fully automated support agents that never sleep.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            onClick={scrollToContact}
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 text-lg rounded-xl glow-strong transition-all duration-300 hover:scale-105"
          >
            Book Your AI Agent
          </Button>
          
          <Button 
            size="lg" 
            variant="outline"
            onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
            className="border-primary/50 text-foreground hover:bg-primary/10 px-8 py-6 text-lg rounded-xl transition-all duration-300"
          >
            See Demo
            <ArrowDown className="ml-2 h-5 w-5" />
          </Button>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary glow-text mb-2">24/7</div>
            <div className="text-sm text-muted-foreground">Always Active</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary glow-text mb-2">&lt;10s</div>
            <div className="text-sm text-muted-foreground">Response Time</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary glow-text mb-2">100%</div>
            <div className="text-sm text-muted-foreground">Automated</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

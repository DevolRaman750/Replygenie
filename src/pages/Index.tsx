import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import NetworkBackground from '@/components/NetworkBackground';
import Hero from '@/components/Hero';
import AgentDemos from '@/components/AgentDemos';
import WhyChoose from '@/components/WhyChoose';
import Pricing from '@/components/Pricing';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import Chatbot from '@/components/Chatbot';

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen">
      <NetworkBackground />
      
      <nav className="relative z-20 flex justify-end p-6">
        <Button 
          variant="ghost" 
          onClick={() => navigate('/about')}
          className="text-foreground hover:text-primary hover:bg-primary/10"
        >
          About Us
        </Button>
      </nav>

      <main className="relative z-10">
        <Hero />
        <AgentDemos />
        <WhyChoose />
        <Pricing />
        <FAQ />
        <Contact />
      </main>

      <footer className="relative z-10 border-t border-primary/20 py-8 text-center text-muted-foreground">
        <p className="text-sm">
          © 2025 ReplyGenie. All rights reserved. Built with AI for AI.
        </p>
      </footer>

      <Chatbot />
    </div>
  );
};

export default Index;
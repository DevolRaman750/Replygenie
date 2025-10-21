import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import NetworkBackground from '@/components/NetworkBackground';

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen">
      <NetworkBackground />
      
      <main className="relative z-10">
        <section className="relative py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <Button 
              variant="ghost" 
              onClick={() => navigate('/')}
              className="mb-8 hover:bg-primary/10"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>

            <div className="animate-fade-in-up">
              <h1 className="text-5xl md:text-6xl font-bold mb-8">
                About <span className="text-primary glow-text">ReplyGenie</span>
              </h1>

              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  At <span className="text-foreground font-semibold">ReplyGenie</span>, we build intelligent AI agents that help businesses scale their customer communication effortlessly. Our mission is to empower startups and enterprises with automation tools that work 24/7 — handling support, boosting conversions, and enhancing user experience.
                </p>

                <p>
                  Founded by <span className="text-foreground font-semibold">Raman Tripathi</span>, an AI automation engineer passionate about solving real business problems through automation. ReplyGenie integrates with your existing website, email, and CRM to automate every customer touchpoint — from chat to call to email.
                </p>

                <div className="bg-card border border-primary/20 rounded-2xl p-8 my-8">
                  <h2 className="text-2xl font-bold mb-4 text-foreground">Our Vision</h2>
                  <p className="text-muted-foreground">
                    We believe the future of customer support is autonomous — and we're building it, one AI agent at a time.
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6 mt-12">
                  <div className="bg-card border border-primary/20 rounded-xl p-6 text-center hover:border-primary/50 transition-all duration-300">
                    <div className="text-3xl font-bold text-primary glow-text mb-2">24/7</div>
                    <div className="text-sm">Always Available</div>
                  </div>
                  <div className="bg-card border border-primary/20 rounded-xl p-6 text-center hover:border-primary/50 transition-all duration-300">
                    <div className="text-3xl font-bold text-primary glow-text mb-2">3+</div>
                    <div className="text-sm">AI Agents</div>
                  </div>
                  <div className="bg-card border border-primary/20 rounded-xl p-6 text-center hover:border-primary/50 transition-all duration-300">
                    <div className="text-3xl font-bold text-primary glow-text mb-2">4+</div>
                    <div className="text-sm">Languages Supported</div>
                  </div>
                </div>

                <div className="mt-12 text-center">
                  <Button 
                    size="lg"
                    onClick={() => {
                      navigate('/');
                      setTimeout(() => {
                        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                      }, 100);
                    }}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 text-lg rounded-xl glow-strong"
                  >
                    Get Started with ReplyGenie
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-primary/20 py-8 text-center text-muted-foreground">
        <p className="text-sm">
          © 2025 ReplyGenie. All rights reserved. Built with AI for AI.
        </p>
      </footer>
    </div>
  );
};

export default About;

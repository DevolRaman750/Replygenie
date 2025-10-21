import { Phone, Mail } from 'lucide-react';

const Contact = () => {

  return (
    <section id="contact" className="relative py-20 px-6 bg-gradient-to-b from-secondary/20 to-transparent">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Want to Supercharge Your Business with AI? <span className="text-primary glow-text">🚀</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Contact us to get your personalized AI agent
          </p>
        </div>

        <div className="max-w-2xl mx-auto space-y-8">
          <div className="bg-card border border-primary/20 rounded-2xl p-8 hover:border-primary/50 transition-all duration-300 hover:glow animate-fade-in-up">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Call us</div>
                <a 
                  href="tel:+919872494516" 
                  className="text-xl font-semibold hover:text-primary transition-colors"
                >
                  +91-9872494516
                </a>
              </div>
            </div>
          </div>

          <div className="bg-card border border-primary/20 rounded-2xl p-8 hover:border-primary/50 transition-all duration-300 hover:glow animate-fade-in-up">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Email us</div>
                <a 
                  href="mailto:ramantripathi0707@gmail.com" 
                  className="text-lg font-semibold hover:text-primary transition-colors break-all"
                >
                  ramantripathi0707@gmail.com
                </a>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/30 rounded-2xl p-8 animate-fade-in-up text-center">
            <h3 className="text-xl font-bold mb-3">📞 Book a Free Consultation</h3>
            <p className="text-muted-foreground">
              Let's discuss how AI agents can transform your customer communication and help your business scale faster.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

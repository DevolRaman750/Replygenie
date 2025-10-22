import { Mail, MessageSquare, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

const AgentDemos = () => {
  const agents = [
    {
      icon: Mail,
      title: "Email Support Agent",
      description: "Reads your docs or site and automatically replies to customer queries with accurate context.",
      videoUrl: "/videos/Email_Agent.mp4",
      color: "from-blue-500/20 to-cyan-500/20"
    },
    {
      icon: MessageSquare,
      title: "Chatbot Agent",
      description: "Embeddable chat widget for any website that handles FAQs, product queries, and lead collection.",
      videoUrl: "chatbot-demo",
      color: "from-purple-500/20 to-pink-500/20"
    },
    {
      icon: Phone,
      title: "Voice Agent",
      description: "Multilingual AI voice bot that can talk with customers in Hindi, English, Marathi, and Gujarati.",
      videoUrl: "/videos/Voice_Agent.mp4",
      color: "from-green-500/20 to-teal-500/20"
    }
  ];

  return (
    <section id="demo" className="relative py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our AI Agent <span className="text-primary glow-text">Suite</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Choose the right automation for your business
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {agents.map((agent, index) => (
            <div
              key={index}
              className="bg-card border border-primary/20 rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:glow animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`bg-gradient-to-br ${agent.color} p-8 border-b border-primary/20`}>
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <agent.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-center mb-3">{agent.title}</h3>
                <p className="text-muted-foreground text-center text-sm">{agent.description}</p>
              </div>
              
              {agent.videoUrl === "chatbot-demo" ? (
                <div className="relative aspect-video bg-secondary/20 flex items-center justify-center">
                  <div className="text-center p-6">
                    <p className="text-muted-foreground mb-4">To review the chatbot, you can talk to Ask ReplyGenie</p>
                    <Button 
                      variant="outline"
                      onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
                      className="border-primary/50"
                    >
                      Try Chatbot
                    </Button>
                  </div>
                </div>
              ) : agent.videoUrl ? (
                <div className="relative aspect-video bg-secondary/20">
                  <video 
                    className="w-full h-full object-cover"
                    controls
                  >
                    <source src={agent.videoUrl} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              ) : (
                <div className="relative aspect-video bg-secondary/20 flex items-center justify-center">
                  <div className="text-center p-6">
                    <p className="text-muted-foreground mb-4">Demo coming soon</p>
                    <Button 
                      variant="outline"
                      onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                      className="border-primary/50"
                    >
                      Request Demo
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AgentDemos;
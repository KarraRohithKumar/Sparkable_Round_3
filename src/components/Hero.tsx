import { useState } from "react";
import { Mail, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

const Hero = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const trustedCompanies = [
    "crypto.com",
    "Podium",
    "FINOM",
    "RYANAIR",
    "amenitiz",
    "fever",
    "FAIRE",
  ];

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      toast({
        title: "Email required",
        description: "Please enter your email address.",
        variant: "destructive",
      });
      return;
    }

    if (!validateEmail(email)) {
      toast({
        title: "Invalid email",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    toast({
      title: "Demo request sent! 🎉",
      description: "We'll be in touch within 24 hours.",
    });

    // Reset after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setEmail("");
    }, 3000);
  };

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-hero-gradient" />
      
      {/* Mountain/Forest Illustration - SVG Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Sky gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-forest-600/80 via-forest-700/90 to-forest-900" />
        
        {/* Animated Clouds */}
        <motion.svg
          className="absolute top-10 left-0 right-0 w-full h-40 opacity-40"
          viewBox="0 0 1200 200"
          preserveAspectRatio="xMidYMid slice"
          animate={{ x: [0, 20, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        >
          <ellipse cx="200" cy="100" rx="120" ry="40" fill="hsl(40 60% 85%)" />
          <ellipse cx="280" cy="90" rx="80" ry="35" fill="hsl(45 70% 90%)" />
          <ellipse cx="900" cy="80" rx="100" ry="45" fill="hsl(40 60% 85%)" />
          <ellipse cx="1000" cy="95" rx="70" ry="30" fill="hsl(45 70% 90%)" />
        </motion.svg>

        {/* Mountains - Back Layer */}
        <svg
          className="absolute bottom-0 left-0 right-0 w-full h-3/4"
          viewBox="0 0 1200 600"
          preserveAspectRatio="xMidYMax slice"
        >
          {/* Far mountains */}
          <polygon points="0,400 150,200 300,350 450,150 600,300 800,100 1000,250 1200,150 1200,600 0,600" 
            fill="hsl(148 45% 32%)" />
          
          {/* Mid mountains */}
          <polygon points="0,450 200,250 400,400 550,220 750,350 900,200 1100,350 1200,280 1200,600 0,600" 
            fill="hsl(150 50% 28%)" />
          
          {/* Near mountains with trees silhouette */}
          <polygon points="0,500 100,350 200,420 350,300 500,400 650,280 800,380 950,320 1100,420 1200,350 1200,600 0,600" 
            fill="hsl(152 45% 22%)" />
        </svg>

        {/* Trees Layer */}
        <svg
          className="absolute bottom-0 left-0 right-0 w-full h-2/5"
          viewBox="0 0 1200 300"
          preserveAspectRatio="xMidYMax slice"
        >
          {/* Tree silhouettes */}
          {[50, 120, 200, 280, 380, 450, 550, 650, 720, 820, 900, 1000, 1080, 1150].map((x, i) => (
            <polygon
              key={i}
              points={`${x},300 ${x - 15 - (i % 3) * 5},200 ${x - 8},180 ${x - 12 - (i % 2) * 3},140 ${x},${100 + (i % 4) * 20} ${x + 12 + (i % 2) * 3},140 ${x + 8},180 ${x + 15 + (i % 3) * 5},200 ${x},300`}
              fill={`hsl(152 ${40 + (i % 3) * 5}% ${12 + (i % 4) * 2}%)`}
            />
          ))}
        </svg>

        {/* Road/Path */}
        <svg
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-2/3"
          viewBox="0 0 800 500"
          preserveAspectRatio="xMidYMax meet"
        >
          <path
            d="M400,50 Q350,150 380,250 Q420,350 350,450 Q320,520 400,550"
            stroke="hsl(35 75% 55%)"
            strokeWidth="60"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M400,50 Q350,150 380,250 Q420,350 350,450 Q320,520 400,550"
            stroke="hsl(40 80% 60%)"
            strokeWidth="40"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center pt-32 pb-20">
        {/* Main Headline */}
        <motion.h1 
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          QA and train your{" "}
          <span className="block">human and AI agents</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p 
          className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          Make every customer interaction better, faster, and more consistent with the optimization platform for CX agents.
        </motion.p>

        {/* Email Capture CTA */}
        <motion.form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row items-center gap-3 max-w-lg mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="relative flex-1 w-full">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isSubmitting || isSubmitted}
              className="pl-12 pr-4 py-6 bg-card/90 border-border/50 backdrop-blur-sm rounded-xl text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/50 w-full"
            />
          </div>
          <Button 
            type="submit"
            variant="accent" 
            size="lg" 
            className="w-full sm:w-auto gap-2 py-6 px-8"
            disabled={isSubmitting || isSubmitted}
          >
            {isSubmitting ? (
              <>
                <motion.div
                  className="w-4 h-4 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
                Sending...
              </>
            ) : isSubmitted ? (
              <>
                <CheckCircle className="w-4 h-4" />
                Sent!
              </>
            ) : (
              <>
                See a demo
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </Button>
        </motion.form>
      </div>

      {/* Trusted Companies */}
      <motion.div 
        className="relative z-10 w-full px-6 pb-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 opacity-70">
            {trustedCompanies.map((company, index) => (
              <motion.span
                key={company}
                className="text-foreground/60 font-semibold text-sm md:text-base tracking-wide hover:text-foreground/90 transition-colors cursor-default"
                whileHover={{ scale: 1.1 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              >
                {company}
              </motion.span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;

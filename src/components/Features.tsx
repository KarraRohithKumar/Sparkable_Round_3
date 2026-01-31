import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { 
  MessageSquare, 
  Brain, 
  BarChart3, 
  Zap, 
  Users, 
  Shield 
} from "lucide-react";

const features = [
  {
    icon: MessageSquare,
    title: "Review 100% of interactions",
    description: "See the full picture of customer interactions across phone, live chat, video, and email support at a glance.",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: Brain,
    title: "AI-Powered Training",
    description: "Coach reps with AI simulations that look, act, and sound like your real customers.",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: BarChart3,
    title: "Real-time Analytics",
    description: "Track performance metrics and identify trends to continuously improve your team's effectiveness.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Zap,
    title: "Instant Feedback",
    description: "Provide immediate, actionable feedback to agents right after customer interactions.",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Enable managers and peers to collaborate on coaching and share best practices.",
    color: "from-rose-500 to-red-500",
  },
  {
    icon: Shield,
    title: "Quality Assurance",
    description: "Ensure every agent meets your quality bar before they ever touch a customer.",
    color: "from-green-500 to-emerald-500",
  },
];

const FeatureCard = ({ feature, index }: { feature: typeof features[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group relative bg-card border border-border rounded-2xl p-6 hover:border-primary/50 transition-all duration-300 cursor-pointer overflow-hidden"
    >
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 bg-gradient-to-br from-primary to-accent" />
      
      {/* Icon */}
      <div className={`relative w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
        <feature.icon className="w-6 h-6 text-white" />
      </div>

      {/* Content */}
      <h3 className="relative text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
        {feature.title}
      </h3>
      <p className="relative text-muted-foreground text-sm leading-relaxed">
        {feature.description}
      </p>

      {/* Arrow on hover */}
      <motion.div
        className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity"
        initial={{ x: -10 }}
        whileHover={{ x: 0 }}
      >
        <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </motion.div>
    </motion.div>
  );
};

const Features = () => {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section id="features" className="py-24 bg-background relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
            Features
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Close the loop from customer{" "}
            <span className="text-primary">insight to agent improvement</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Everything you need to train, evaluate, and optimize your customer experience team.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

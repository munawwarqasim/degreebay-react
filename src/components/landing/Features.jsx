import React from 'react';
import { motion } from 'framer-motion';
import { Globe, ShieldCheck, TrendingUp, BookOpen } from 'lucide-react';

const features = [
  {
    icon: Globe,
    title: 'Flexible',
    description: 'Learn anytime, anywhere with our fully online programs designed for global accessibility.'
  },
  {
    icon: ShieldCheck,
    title: 'Recognised',
    description: 'All our programs are UGC-compliant and university-approved, ensuring full academic validity.'
  },
  {
    icon: TrendingUp,
    title: 'Affordable',
    description: 'We offer a transparent fee structure with no hidden charges, making quality education attainable.'
  },
  {
    icon: BookOpen,
    title: 'Accessible',
    description: 'Our platform is open to students in India and abroad, with an intuitive, user-friendly interface.'
  }
];

const Features = () => {
  return (
    <section id="why-us" className="py-24 bg-secondary/30 relative overflow-hidden">
      <div className="absolute inset-0 z-0 bg-grid-pattern opacity-50"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-extrabold text-foreground mb-4">
            Why Choose <span className="text-primary">Edulease EdTech?</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Our commitment is to make education flexible, recognised, affordable, and accessible for everyone.
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.05, type: 'spring', stiffness: 100 }}
              className="relative bg-card/50 backdrop-blur-md p-8 rounded-xl border border-border glow-border transform hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 mb-6">
                <feature.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
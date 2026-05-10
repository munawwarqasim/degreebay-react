import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Users, Clock } from 'lucide-react';

const benefits = [
  {
    icon: Zap,
    title: 'Accelerate Your Career',
    description: 'Gain a recognised degree without pausing your professional life. Our flexible online model allows you to study and work simultaneously, applying new skills in real-time.'
  },
  {
    icon: Users,
    title: 'Learn with a Global Community',
    description: 'Connect with a diverse network of peers and faculty from around the world. Broaden your perspective and build international connections right from your home.'
  },
  {
    icon: Clock,
    title: 'Study on Your Schedule',
    description: 'Take control of your education with self-paced learning. Access course materials and lectures whenever it suits you, fitting your studies around your personal and professional life.'
  }
];

const WhyOnline = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
       <div className="absolute inset-0 z-0 bg-grid-pattern opacity-50"></div>
       <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="space-y-8"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground">
              The Future of Education is Here. <br />
              <span className="text-primary">And It's Online.</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Online learning is no longer just an alternative—it's a powerful, modern approach to higher education that offers unparalleled flexibility, global access, and career-focused outcomes.
            </p>
            <div className="space-y-6">
              {benefits.map((benefit, index) => (
                <motion.div 
                  key={index} 
                  className="flex items-start space-x-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                >
                  <div className="flex-shrink-0 bg-primary/10 p-3 rounded-lg mt-1">
                    <benefit.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">{benefit.title}</h3>
                    <p className="text-muted-foreground">{benefit.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 50 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative h-full min-h-[450px]"
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-primary to-amber-300 transform -rotate-3 scale-105 opacity-20 blur-2xl"></div>
            <img  
              className="absolute inset-0 w-full h-full object-cover rounded-2xl shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500"
              alt="A student smiling while studying online with a laptop" 
              src="https://images.unsplash.com/photo-1623124099135-948a22b49ad2" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyOnline;
import React from 'react';
import { motion } from 'framer-motion';
import { Scale, GraduationCap, Globe, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const compliancePoints = [
  {
    icon: Scale,
    title: 'UGC‑Recognised Online Degrees',
    text: "The UGC has formally confirmed that degrees earned via online delivery hold the same value and legitimacy as traditional, campus‑based qualifications. Both undergraduate and postgraduate credentials awarded online carry identical academic and professional standing, provided the program fully complies with UGC guidelines."
  },
  {
    icon: GraduationCap,
    title: 'Dual‑Degree Flexibility under NEP 2020',
    text: 'Under the National Education Policy (NEP) 2020, students can pursue two degrees simultaneously, all via online study. This flexible model lets learners combine programs to build a broader skill set and strengthen their career prospects—without ever attending a physical classroom.'
  },
  {
    icon: Globe,
    title: 'Global Access for Indian and International Learners',
    text: 'Whether you’re based in India, living abroad, or coming from another country, our online delivery ensures you receive the same UGC‑approved curriculum, assessments, and certification as on‑campus students—guaranteeing standardised quality, convenience, and worldwide recognition.'
  },
];

const UgcCompliance = () => {
  return (
    <section id="ugc-compliance" className="py-24 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30, scale: 0.9 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative group"
          >
             <div className="absolute -inset-2 bg-gradient-to-r from-primary to-amber-400 rounded-xl blur opacity-25 group-hover:opacity-40 transition duration-1000 animate-tilt"></div>
             <img  className="relative rounded-xl shadow-2xl w-full h-auto border-2 border-border" alt="UGC Public Notice on degree equivalence" src="https://storage.googleapis.com/hostinger-horizons-assets-prod/c0ee1518-50f1-47ac-8785-bff4d07341a1/1bbea4a9908606dc81fa0739d210e881.jpg" />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mt-2 mb-4">
                Your Degree, <span className="text-primary">Fully Recognised & Compliant</span>
              </h2>
            </div>
            
            <div className="space-y-6">
              {compliancePoints.map((point, index) => (
                <motion.div 
                  key={index} 
                  className="flex items-start space-x-4"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                >
                  <div className="flex-shrink-0 mt-1 bg-primary/10 p-2 rounded-full">
                    <point.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">{point.title}</h3>
                    <p className="text-muted-foreground">{point.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
             <Button asChild className="mt-6 bg-primary hover:bg-amber-500 transform hover:scale-105 transition-transform duration-300">
              <Link to="/ugc-compliance">
                Learn More About UGC Rules <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default UgcCompliance;
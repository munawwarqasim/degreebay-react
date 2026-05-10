import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const SchedulingSection = () => {
  return (
    <section className="py-20 bg-secondary/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-card border border-border rounded-2xl shadow-2xl shadow-black/20 p-8 md:p-12 overflow-hidden text-center"
        >
          <div className="inline-block bg-primary/10 p-4 rounded-full mb-6">
            <Calendar className="h-10 w-10 text-primary" />
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
            Schedule a Meeting with Our Onboarding Manager
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto mb-8">
            Have questions? Book a one-on-one session with our expert team to get personalized guidance and find the perfect program for you.
          </p>
          <Button asChild size="lg" className="group">
            <Link to="/schedule-onboarding">
              Book My Meeting
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default SchedulingSection;
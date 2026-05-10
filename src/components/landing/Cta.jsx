import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, MessageSquare } from 'lucide-react';

const Cta = () => {
  return (
    <section className="py-20 bg-gray-800/50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          className="bg-gradient-to-r from-teal-500/20 to-cyan-500/20 rounded-xl p-10 text-center border border-teal-500/30"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Ready to Start Your Learning Journey?
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Take the next step in your career with a recognised online degree. Explore our programs and find the perfect fit for you.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 text-white font-bold shadow-lg transform hover:scale-105 transition-transform duration-300 group"
          >
            <a href="https://wa.me/919495710181" target="_blank" rel="noopener noreferrer">
              Enquire Now <MessageSquare className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Cta;
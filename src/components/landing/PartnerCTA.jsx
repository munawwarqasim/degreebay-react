import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, HeartHandshake as Handshake } from 'lucide-react';

const PartnerCTA = () => {
  const handleEnquireClick = () => {
    window.open('https://wa.me/919495710181', '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="partner-login" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-br from-[#1c1c1c] to-black rounded-2xl p-10 md:p-16 text-center border border-amber-400/20 shadow-2xl shadow-amber-500/10 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-grid-amber opacity-5"></div>
          <div className="relative z-10 flex flex-col items-center">
            
            <div className="bg-amber-400/10 p-4 rounded-full mb-6 inline-block">
                <Handshake className="h-10 w-10 text-amber-400" />
            </div>
            
            <p className="font-semibold text-amber-400/80 tracking-widest uppercase mb-4">Become a Partner</p>

            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
              Collaborate with Edulease EdTech
            </h2>
            <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
              Join us in our mission to make quality education accessible to all. We invite institutions and educational consultants to partner with us and expand learning opportunities globally.
            </p>
            <Button
              onClick={handleEnquireClick}
              size="lg"
              className="bg-amber-400 text-black hover:bg-amber-500 font-bold shadow-lg shadow-amber-500/20 transform hover:scale-105 transition-all duration-300 group"
            >
              Enquire About Partnership
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PartnerCTA;
import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Download, MessageCircle } from 'lucide-react';
import { BROCHURE_CONFIG } from '@/config/brochure';

const BrochureCTA = () => {
  return (
    <section id="brochure-cta" className="py-20 bg-[#181818]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-amber-900/20 to-amber-800/20 rounded-2xl p-8 md:p-12 shadow-2xl overflow-hidden relative border border-amber-400/20">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl"></div>
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl"></div>
          <div className="grid md:grid-cols-3 gap-8 items-center relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="md:col-span-1 flex justify-center"
            >
              <img src="https://storage.googleapis.com/hostinger-horizons-assets-prod/c0ee1518-50f1-47ac-8785-bff4d07341a1/1dd2e9b8ef11f76ba5747e7993728fbd.jpg" alt="Edulease EdTech Emblem" className="h-32 w-auto" style={{ mixBlendMode: 'lighten' }} />
            </motion.div>
            <div className="md:col-span-2 text-center md:text-left">
              <h2 className="text-3xl font-extrabold text-white mb-3">
                Ready to Take the Next Step?
              </h2>
              <p className="text-gray-300 mb-6 max-w-2xl mx-auto md:mx-0">
                Download our comprehensive brochure for detailed information on all our programs. For immediate assistance, connect with our admissions team on WhatsApp.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Button asChild size="lg" className="bg-amber-400 text-black hover:bg-amber-500 font-bold shadow-lg transform hover:scale-105 transition-transform duration-300">
                   <a href={BROCHURE_CONFIG.URL} target="_blank" rel="noopener noreferrer">
                    <Download className="mr-2 h-5 w-5" />
                    Download Brochure
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-black font-bold shadow-lg transform hover:scale-105 transition-transform duration-300">
                  <a href="https://wa.me/919495710181" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Contact on WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrochureCTA;
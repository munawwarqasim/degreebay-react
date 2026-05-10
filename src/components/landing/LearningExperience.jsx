import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { PlayCircle, X } from 'lucide-react';

const LearningExperience = () => {
  const [showDemo, setShowDemo] = useState(false);

  const openDemo = () => setShowDemo(true);
  const closeDemo = () => setShowDemo(false);

  return (
    <>
      <section className="py-24 bg-secondary/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-50"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-secondary/30 to-background"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="space-y-6"
            >
              <h2 className="text-3xl md:text-4xl font-extrabold text-foreground">
                A World-Class Learning Experience
              </h2>
              <p className="text-lg text-muted-foreground">
                Our state-of-the-art Learning Management System (LMS) is designed for an intuitive and engaging educational journey. Access course materials, interactive sessions, and support services—all in one place.
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <motion.li initial={{opacity: 0, x: -10}} whileInView={{opacity: 1, x: 0}} transition={{delay: 0.1}} className="flex items-center"><span className="text-primary mr-2">✔</span> Flexible, self-paced learning schedules.</motion.li>
                <motion.li initial={{opacity: 0, x: -10}} whileInView={{opacity: 1, x: 0}} transition={{delay: 0.15}} className="flex items-center"><span className="text-primary mr-2">✔</span> Access to a rich digital library and resources.</motion.li>
                <motion.li initial={{opacity: 0, x: -10}} whileInView={{opacity: 1, x: 0}} transition={{delay: 0.2}} className="flex items-center"><span className="text-primary mr-2">✔</span> Direct interaction with faculty and peers.</motion.li>
              </ul>
              <Button onClick={openDemo} size="lg" className="bg-primary text-primary-foreground hover:bg-amber-500 font-bold transform hover:scale-105 transition-transform">
                <PlayCircle className="mr-2 h-5 w-5" />
                See LMS Demo
              </Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 30 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="relative group"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-amber-300 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 animate-tilt"></div>
              <div className="relative">
                <img className="rounded-xl shadow-2xl w-full h-auto cursor-pointer" alt="Screenshot of a modern Learning Management System dashboard" src="https://images.unsplash.com/photo-1681583721761-5b42c7881164" />
                <div onClick={openDemo} className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl cursor-pointer">
                  <PlayCircle className="h-20 w-20 text-white/80" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {showDemo && (
          <motion.div 
            initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={closeDemo}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="relative w-full max-w-4xl aspect-video bg-black rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button onClick={closeDemo} className="absolute -top-3 -right-3 bg-white rounded-full p-1.5 text-black z-10 hover:scale-110 transition-transform">
                <X className="h-6 w-6" />
              </button>
              <iframe
                src="https://player.vimeo.com/video/863538145?utm_source=YOURLS&utm_medium=ShortLink&utm_campaign=URI_ausp&autoplay=1"
                className="w-full h-full rounded-lg"
                frameBorder="0"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                title="LMS Demo Video"
              ></iframe>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default LearningExperience;
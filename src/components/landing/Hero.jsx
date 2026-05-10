import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Calendar, School, Landmark, Building } from 'lucide-react';
import { Link } from 'react-router-dom';
const affiliations = [{
  icon: School,
  title: "IITs",
  description: "Partnering with India's premier technical institutes."
}, {
  icon: Landmark,
  title: "Central Universities",
  description: "Collaborating with prestigious central government universities."
}, {
  icon: Building,
  title: "State Universities",
  description: "Working with top-tier state-governed academic institutions."
}];
const Hero = () => {
  const sentence = {
    hidden: {
      opacity: 1
    },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.5,
        staggerChildren: 0.02
      }
    }
  };
  const letter = {
    hidden: {
      opacity: 0,
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0
    }
  };
  const taglineText = "We deliver high-quality, UGC-compliant UG, PG, and Diploma programs through a flexible online platform, backed by India's most reputed universities.";
  return <section className="relative min-h-screen flex flex-col justify-center text-center text-white overflow-hidden pt-20 pb-10 md:pt-0 md:pb-0">
      <div className="absolute inset-0 z-0">
        <img alt="An abstract, futuristic image representing global education and technology" className="w-full h-full object-cover" src="https://horizons-cdn.hostinger.com/c0ee1518-50f1-47ac-8785-bff4d07341a1/photo-1650954934136-49a644cda481-qV3oO.jpeg" />
        <div className="absolute inset-0 bg-black/70"></div>
      </div>
      
      <div className="relative z-10 max-w-5xl mx-auto px-4 flex-grow flex flex-col justify-center pt-10 md:pt-0">
        <motion.div initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        ease: "easeOut"
      }}>
          {/* The logo that was here was removed as it was a duplicate. The main logo is handled by the Header component. */}
          <motion.h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight mb-4 md:mb-6 bg-clip-text text-transparent bg-gradient-to-br from-white to-gray-400" initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 0.2,
          duration: 0.8
        }}>
            Unlock Your Potential,
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-yellow-500">Globally Recognised.</span>
          </motion.h1>
          <motion.p className="text-base md:text-xl text-slate-200 max-w-3xl mx-auto mb-8 md:mb-10 font-medium px-2" variants={sentence} initial="hidden" animate="visible">
            {taglineText.split("").map((char, index) => <motion.span key={char + "-" + index} variants={letter}>
                {char}
              </motion.span>)}
          </motion.p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center px-4">
            <Button asChild size="lg" className="text-lg px-8 py-6 bg-primary text-primary-foreground hover:bg-amber-500 shadow-lg shadow-primary/20 transform hover:scale-105 transition-transform duration-300 group w-full sm:w-auto">
              <Link to="/programs">
                Explore Programs <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-lg px-8 py-6 border-primary text-primary hover:bg-primary hover:text-primary-foreground shadow-lg transform hover:scale-105 transition-transform duration-300 group w-full sm:w-auto">
              <Link to="/schedule-onboarding">
                <Calendar className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                Schedule a Meeting
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>

      <motion.div className="relative z-10 w-full py-8 mt-auto" initial={{
      opacity: 0,
      y: 50
    }} animate={{
      opacity: 1,
      y: 0
    }} transition={{
      delay: 0.8,
      duration: 0.8
    }}>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {affiliations.map((item, index) => <motion.div key={index} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-4 flex items-center space-x-4" initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 1 + index * 0.15,
            duration: 0.5
          }}>
                <div className="bg-primary/20 p-3 rounded-md">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-white">{item.title}</h3>
                  <p className="text-xs text-gray-300">{item.description}</p>
                </div>
              </motion.div>)}
          </div>
        </div>
      </motion.div>
    </section>;
};
export default Hero;
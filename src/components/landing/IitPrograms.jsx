import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight, Cpu, School } from 'lucide-react';
import { iitPrograms } from '@/data/iit-programs';

const ProgramListItem = ({ name, path }) => {
  const handleEnquireClick = (e) => {
    e.preventDefault();
    window.open('https://wa.me/919495710181', '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="flex justify-between items-center py-4 border-b border-gray-700/50">
      <span className="text-gray-300">{name}</span>
      <a 
        href="https://wa.me/919495710181" 
        onClick={handleEnquireClick}
        className="text-primary hover:text-amber-300 font-semibold transition-colors duration-300 text-sm"
      >
        Enquire
      </a>
    </div>
  );
};

const IitPrograms = () => {
  const mtechPrograms = iitPrograms.filter(p => p.category === 'Executive MTech');
  const emastersPrograms = iitPrograms.filter(p => p.category === 'eMasters');
  const embaPrograms = iitPrograms.filter(p => p.category === 'Executive MBA');

  return (
    <section id="iit-programs" className="py-20 bg-[#121212] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-block bg-primary/10 p-3 rounded-full mb-4">
            <School className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Exclusive Programs from IITs
          </h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            Upskill with industry-focused Executive M.Tech, eMasters and Executive MBA programs designed for working professionals.
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {/* Executive MTech */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-gray-900/50 p-8 rounded-2xl border border-gray-800 shadow-2xl"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Executive M.Tech</h3>
            <div className="space-y-2">
              {mtechPrograms.map(program => (
                <ProgramListItem key={program.id} name={program.shortName} path={`/course/${program.id}`} />
              ))}
            </div>
          </motion.div>

          {/* eMasters */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-gray-900/50 p-8 rounded-2xl border border-gray-800 shadow-2xl"
          >
            <h3 className="text-2xl font-bold text-white mb-6">eMasters</h3>
            <div className="space-y-2">
              {emastersPrograms.map(program => (
                <ProgramListItem key={program.id} name={program.shortName} path={`/course/${program.id}`} />
              ))}
            </div>
          </motion.div>

          {/* Executive MBA */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-gray-900/50 p-8 rounded-2xl border border-gray-800 shadow-2xl"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Executive MBA</h3>
            <div className="space-y-2">
              {embaPrograms.map(program => (
                <ProgramListItem key={program.id} name={program.shortName} path={`/course/${program.id}`} />
              ))}
            </div>
          </motion.div>

        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <Button asChild size="lg" className="bg-primary hover:bg-amber-500 text-black font-bold group">
            <Link to="/iit-programs">
              Explore All Programs
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default IitPrograms;
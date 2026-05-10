import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ClipboardList, Clock, CheckSquare, ArrowRight, IndianRupee } from 'lucide-react';
import { Link } from 'react-router-dom';
import { diplomaCourses } from '@/data/diploma';
import MotionCanvas from '@/components/common/MotionCanvas';

const diplomaPrograms = Object.values(diplomaCourses).map(course => ({
  name: course.title,
  duration: course.duration,
  eligibility: course.eligibility,
  fees: course.fees,
  path: `/course/${course.id}`,
  description: course.about.substring(0, 150) + '...',
}));


const ProgramCard = ({ program, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.2, delay: index * 0.02, ease: 'easeOut' }}
      className="relative bg-card/80 backdrop-blur-md rounded-xl border border-border p-6 flex flex-col group overflow-hidden shadow-lg shadow-black/10 glow-border"
    >
      <div className="flex-grow">
        <div className="flex items-start space-x-3 mb-4">
           <div className="bg-primary/10 p-3 rounded-full">
            <ClipboardList className="text-primary h-6 w-6" />
          </div>
          <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">{program.name}</h3>
        </div>
        
        <p className="text-sm text-muted-foreground mb-6 flex-grow">{program.description}</p>
        
        <div className="space-y-4 text-sm">
          <div className="flex items-center space-x-2 text-muted-foreground">
            <Clock className="h-5 w-5 text-primary flex-shrink-0" />
            <span>{program.duration}</span>
          </div>
           <div className="flex items-center space-x-2 text-muted-foreground">
            <IndianRupee className="h-5 w-5 text-primary flex-shrink-0" />
            <span>{program.fees}</span>
          </div>
          <div className="flex items-start space-x-2 text-muted-foreground">
            <CheckSquare className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
            <span><span className='font-medium'>Eligibility:</span> {program.eligibility}</span>
          </div>
        </div>
      </div>
      <Button asChild className="w-full mt-8 bg-primary/90 hover:bg-primary transition-all duration-300 transform group-hover:scale-105">
        <Link to={program.path}>
          Explore Program <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </Button>
    </motion.div>
  );
};

const DiplomaPage = () => {
  return (
    <>
      <Helmet>
        <title>Advanced Diploma Programs - Edulease EdTech</title>
        <meta name="description" content="Upskill with our industry-focused online Advanced Diploma programs." />
      </Helmet>
      <div className="pt-24 pb-20 bg-background relative overflow-hidden">
        <MotionCanvas />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="text-center mb-16 pt-8"
          >
            <h1 className="text-4xl md:text-6xl font-extrabold text-foreground mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary via-amber-400 to-yellow-500">
              Advanced Diploma Programs
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Gain specialized, industry-relevant skills with our flexible, career-focused advanced courses.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {diplomaPrograms.map((prog, index) => (
              <ProgramCard key={index} program={prog} index={index} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default DiplomaPage;
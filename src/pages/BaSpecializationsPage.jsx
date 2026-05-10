import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock, Zap, MonitorPlay } from 'lucide-react';
import { baSpecializationCourses } from '@/data/ba-specializations';

const programs = Object.values(baSpecializationCourses);

const ProgramCard = ({ program, index }) => {
  const Icon = program.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-card rounded-xl border border-border p-6 flex flex-col hover:border-primary/50 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
    >
      <div className="flex-grow">
        <div className="flex items-center space-x-4 mb-4">
          <div className="bg-primary/10 p-3 rounded-full">
            <Icon className="text-primary h-6 w-6" />
          </div>
          <h3 className="text-xl font-bold text-foreground">{program.shortName}</h3>
        </div>
        <p className="text-sm text-muted-foreground mb-6">{program.description}</p>
      </div>
      <Button asChild className="w-full mt-auto">
        <Link to={`/course/${program.title.toLowerCase().replace(/[\s().&]/g, '-').replace(/--/g, '-')}`}>
          Explore Syllabus <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </Button>
    </motion.div>
  );
};

const BaSpecializationsPage = () => {
  return (
    <>
      <Helmet>
        <title>BA with Specializations - Edulease EdTech</title>
        <meta name="description" content="Explore our BA (Hons.) programs with specializations in Economics, English, History, Political Science, Psychology, and Sociology." />
      </Helmet>
      <div className="pt-24 pb-20 bg-background relative">
        <div className="absolute inset-0 z-0">
          <img alt="Students collaborating in a modern university setting" className="w-full h-full object-cover opacity-10" src="https://horizons-cdn.hostinger.com/c0ee1518-50f1-47ac-8785-bff4d07341a1/5ef34a41e18872928eded6d3753db92a.jpg" />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16 pt-8"
          >
            <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-4">
              BA (Hons.) with <span className="text-primary">Specializations</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Dive deep into your chosen field with our specialized Bachelor of Arts programs, designed for focused, in-depth learning.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-secondary/50 border border-border rounded-xl p-8 mb-12 grid md:grid-cols-3 gap-8 text-center">
              <div className="flex flex-col items-center">
                <MonitorPlay className="h-10 w-10 text-primary mb-3"/>
                <h3 className="font-bold text-lg text-foreground">Live & Recorded Classes</h3>
                <p className="text-muted-foreground text-sm">Flexible learning with a mix of live interactive sessions and recorded lectures.</p>
              </div>
              <div className="flex flex-col items-center">
                <BookOpen className="h-10 w-10 text-primary mb-3"/>
                <h3 className="font-bold text-lg text-foreground">Digital Study Material</h3>
                <p className="text-muted-foreground text-sm">Access comprehensive, chapter-wise digital materials anytime, anywhere.</p>
              </div>
              <div className="flex flex-col items-center">
                <Zap className="h-10 w-10 text-primary mb-3"/>
                <h3 className="font-bold text-lg text-foreground">Executive Development</h3>
                <p className="text-muted-foreground text-sm">Enhanced with an Academic & Executive Development Program (AEDP) for career readiness.</p>
              </div>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((prog, index) => (
              <ProgramCard key={index} program={prog} index={index} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default BaSpecializationsPage;
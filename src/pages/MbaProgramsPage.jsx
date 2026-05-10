import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart, DollarSign, Truck, Users, BrainCircuit, Lightbulb } from 'lucide-react';

const mbaPrograms = [
    { 
        name: 'MBA - Logistics', 
        fullName: 'MBA - Logistics & Supply Chain Management',
        path: '/course/mba-logistics', 
        icon: Truck,
        description: "Master the flow of goods and services from origin to consumption in a globalized world."
    },
    { 
        name: 'MBA - Marketing', 
        fullName: 'MBA - Marketing Management',
        path: '/course/mba-marketing', 
        icon: BarChart,
        description: "Become an expert in creating, communicating, and delivering value to customers in the digital age."
    },
    { 
        name: 'MBA - Finance', 
        fullName: 'MBA - Financial Management',
        path: '/course/mba-finance', 
        icon: DollarSign,
        description: "Gain expertise in financial analysis, investment strategies, and corporate finance."
    },
    { 
        name: 'MBA - Entrepreneurship', 
        path: '/course/mba-entrepreneurship', 
        icon: Lightbulb,
        description: "Cultivate the skills to launch, manage, and scale a successful business venture."
    },
    { 
        name: 'MBA - Big Data Analytics', 
        path: '/course/mba-bigdata', 
        icon: BrainCircuit,
        description: "Leverage data to drive strategic business decisions and gain a competitive edge."
    }
];

const MbaCard = ({ program, index }) => {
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
          <h3 className="text-xl font-bold text-foreground">{program.name}</h3>
        </div>
        <p className="text-sm text-muted-foreground mb-6">{program.description}</p>
      </div>
      <Button asChild className="w-full mt-auto">
        <Link to={program.path}>
          Explore Syllabus <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </Button>
    </motion.div>
  );
};


const MbaProgramsPage = () => {
  return (
    <>
      <Helmet>
        <title>MBA Programs & Specializations - Edulease EdTech</title>
        <meta name="description" content="Explore our specialized MBA programs including Logistics, Marketing, Finance, Entrepreneurship, and Big Data Analytics." />
      </Helmet>
      <div className="pt-24 pb-20 bg-background relative">
        <div className="absolute inset-0 z-0">
          <img alt="Modern business meeting room" className="w-full h-full object-cover opacity-10" src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1932&auto=format&fit=crop" />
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
              MBA <span className="text-primary">Specializations</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Choose your path to leadership with our industry-focused MBA programs, designed for ambitious professionals.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mbaPrograms.map((prog, index) => (
              <MbaCard key={index} program={prog} index={index} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default MbaProgramsPage;
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ClipboardList, Clock, CheckSquare, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const diplomaPrograms = [
  { name: 'Diploma in Application Development', duration: '1 Year', semesters: 2, path: "/course/diploma-application-development", description: "Learn core programming, software development, and app design. This one-year online diploma builds practical skills for tech roles in web and mobile development. Ideal for IT beginners or professionals seeking real-world coding expertise." },
  { name: 'Diploma in Internet of Things (IoT)', duration: '1 Year', semesters: 2, path: "/course/diploma-internet-of-things", description: "Master IoT frameworks, device integration, and sensor technologies. This program prepares you for smart technology careers in automation, logistics, and smart infrastructure, offering hands-on learning in a flexible, fully online format." },
  { name: 'Diploma in Artificial Intelligence', duration: '1 Year', semesters: 2, path: "/course/diploma-artificial-intelligence", description: "Build expertise in AI, machine learning, and automation. This one-year diploma trains students for cutting-edge tech roles in data science, AI solutions, and predictive analytics across diverse industries and applications." },
  { name: 'Diploma in Cyber Security', duration: '1 Year', semesters: 2, path: "/course/diploma-cyber-security", description: "Explore digital forensics, network protection, and ethical hacking. This online program is ideal for those seeking high-demand careers in cybersecurity, information assurance, and data protection in today’s digital-first world." },
  { name: 'Diploma in Computer Applications', duration: '1 Year', semesters: 2, path: "/course/diploma-computer-applications", description: "This foundational program provides essential IT skills in office automation, basic programming, and database concepts. It is perfect for enhancing digital literacy for any professional." },
];

const ProgramCard = ({ program, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-[#181818] rounded-xl border border-gray-800 p-6 flex flex-col hover:border-amber-400/50 hover:shadow-2xl hover:shadow-amber-500/5 transition-all duration-300 transform hover:-translate-y-1"
    >
      <div>
        <div className="flex items-center space-x-3 mb-4">
           <div className="bg-amber-400/10 p-2 rounded-full">
            <ClipboardList className="text-amber-400 h-5 w-5" />
          </div>
          <h3 className="text-xl font-bold text-white">{program.name}</h3>
        </div>
        
        <p className="text-sm text-gray-400 mb-6 flex-grow">{program.description}</p>
        
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="flex items-center space-x-2 text-gray-300">
            <Clock className="h-5 w-5 text-amber-400" />
            <span>{program.duration}</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-300">
            <CheckSquare className="h-5 w-5 text-amber-400" />
            <span>{program.semesters} Semesters</span>
          </div>
        </div>
      </div>
      <Button asChild className="bg-amber-400 text-black hover:bg-amber-500 font-bold w-full mt-auto">
        <Link to={program.path}>
          Enquire Now <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </Button>
    </motion.div>
  );
};

const PgDiplomaPage = () => {
  return (
    <>
      <Helmet>
        <title>PG Diploma Programs - Edulease EdTech</title>
        <meta name="description" content="Upskill with our industry-focused online Post-Graduate Diploma programs." />
      </Helmet>
      <div className="pt-32 pb-20 bg-[#121212]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
              PG Diploma Programs
            </h1>
            <p className="text-lg text-gray-400 max-w-3xl mx-auto">
              Gain specialized, industry-relevant skills with our flexible PG Diploma courses.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {diplomaPrograms.map((prog, index) => (
              <ProgramCard key={index} program={prog} index={index} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default PgDiplomaPage;
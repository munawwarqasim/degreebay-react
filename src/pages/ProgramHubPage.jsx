import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, GraduationCap, School, Award } from 'lucide-react';
import MotionCanvas from '@/components/common/MotionCanvas';

const programCategories = [
  {
    title: "Undergraduate Programs",
    description: "Build a strong foundation for your career with our flexible and fully-recognised online UG degrees.",
    link: "/ug-programs",
    icon: BookOpen,
    imgSrc: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Postgraduate Programs",
    description: "Specialize in your field of interest with our advanced, fully online PG degrees, designed to accelerate your career.",
    link: "/pg-programs",
    icon: GraduationCap,
    imgSrc: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Exclusive IIT Programs",
    description: "Upskill with industry-focused Executive M.Tech, eMasters, and Executive MBA programs for working professionals.",
    link: "/iit-programs",
    icon: School,
    imgSrc: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Advanced Diploma Programs",
    description: "Gain specialized, industry-relevant skills with our flexible, career-focused advanced diploma courses.",
    link: "/diploma-programs",
    icon: Award,
    imgSrc: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop"
  }
];

const CategoryCard = ({ category, index }) => {
  const Icon = category.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="relative group overflow-hidden rounded-xl border border-border bg-card shadow-lg"
    >
      <Link to={category.link} className="block">
        <div className="h-56">
          <img src={category.imgSrc} alt={category.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-6">
          <div className="bg-primary/10 p-3 rounded-full inline-block mb-3">
             <Icon className="h-6 w-6 text-primary" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">{category.title}</h3>
          <p className="text-gray-300 mb-4">{category.description}</p>
          <div className="text-primary font-semibold flex items-center group-hover:translate-x-1 transition-transform duration-300">
            Explore <ArrowRight className="ml-2 h-4 w-4" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
};


const ProgramHubPage = () => {
  return (
    <>
      <Helmet>
        <title>Our Programs - Edulease EdTech</title>
        <meta name="description" content="Explore a wide range of Undergraduate, Postgraduate, IIT, and Diploma programs offered by Edulease EdTech to advance your career." />
      </Helmet>
      <div className="pt-24 pb-20 bg-background relative overflow-hidden">
        <MotionCanvas />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="text-center mb-16 pt-8"
          >
            <h1 className="text-4xl md:text-6xl font-extrabold text-foreground mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary via-amber-400 to-yellow-500">
              Find Your Perfect Program
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Whether you're starting your academic journey, advancing your career, or specializing your skills, we have a program for you.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {programCategories.map((cat, index) => (
              <CategoryCard key={cat.title} category={cat} index={index} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default ProgramHubPage;
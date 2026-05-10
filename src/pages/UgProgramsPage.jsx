import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Book, Clock, IndianRupee, ArrowRight, Info, Briefcase, GraduationCap, Network } from 'lucide-react';
import { Link } from 'react-router-dom';
import MotionCanvas from '@/components/common/MotionCanvas';

const programClusters = [
  {
    clusterName: "Commerce & Business",
    programs: [
      { 
        name: 'B.Com', 
        firstYearFee: 8250,
        totalFee: 22750,
        duration: "3 Years", 
        path: "/course/bcom", 
        description: "Study commerce, finance, and accountancy in a flexible online format. Perfect for careers in business, banking, or entrepreneurship."
      },
      { 
        name: 'B.Com E-Accounting', 
        firstYearFee: 15550,
        totalFee: 46230,
        duration: "3 Years", 
        path: "/course/bcom-e-accounting", 
        description: "A specialized B.Com focusing on modern, technology-driven accounting practices like ERP and GST e-filing."
      },
      { 
        name: 'B.Com E-Commerce', 
        firstYearFee: 15550,
        totalFee: 46230,
        duration: "3 Years", 
        path: "/course/bcom-e-commerce", 
        description: "A B.Com degree for the digital economy, focusing on e-commerce, digital marketing, and web technologies."
      },
      { 
        name: 'BBA', 
        firstYearFee: 18760, 
        totalFee: 55860,
        duration: "3 Years", 
        path: "/course/bba",
        description: "Develop leadership and management skills. Ideal for aspiring entrepreneurs or professionals aiming for corporate success."
      },
    ]
  },
  {
    clusterName: "Technology",
    programs: [
      { 
        name: 'BCA', 
        firstYearFee: 22500, 
        totalFee: 66500,
        duration: "3 Years", 
        path: "/course/bca",
        isWLP: true,
        description: "Dive into software development, programming, and IT fundamentals. This program includes internship opportunities."
      },
    ]
  },
  {
    clusterName: "Arts & Humanities",
    programs: [
      { 
        name: 'BA (History, Economics, Politics)', 
        firstYearFee: 8250, 
        totalFee: 22750,
        duration: "3 Years", 
        path: "/course/ba-hep", 
        description: "Explore history, economics, and politics through this online multidisciplinary degree. Ideal for careers in civil services, teaching, or public policy.",
      },
      { 
        name: 'BA English', 
        firstYearFee: 13800,
        totalFee: 40800,
        duration: "3 Years", 
        path: "/course/ba-english", 
        isInternship: true,
        hasLimitedClasses: true,
        description: "Combines advanced English studies with an optional internship, supported by focused live and recorded classes."
      },
      { 
        name: 'BA Economics', 
        firstYearFee: 13800,
        totalFee: 40800,
        duration: "3 Years", 
        path: "/course/ba-economics",
        isInternship: true,
        hasLimitedClasses: true,
        description: "A specialized program in Economics enhanced with an optional internship and focused learning."
      },
      { 
        name: 'BA Hindi', 
        firstYearFee: 13800,
        totalFee: 40800,
        duration: "3 Years", 
        path: "/course/ba-hindi",
        isInternship: true,
        hasLimitedClasses: true,
        description: "Immerse yourself in Hindi literature and grammar, with an optional internship to apply your skills."
      },
      { 
        name: 'BA History', 
        firstYearFee: 13800,
        totalFee: 40800,
        duration: "3 Years", 
        path: "/course/ba-history", 
        isInternship: true,
        hasLimitedClasses: true,
        description: "Explore ancient and modern history, featuring an optional internship and focused learning support."
      },
      { 
        name: 'BA Political Science', 
        firstYearFee: 13800,
        totalFee: 40800,
        duration: "3 Years", 
        path: "/course/ba-political-science", 
        isInternship: true,
        hasLimitedClasses: true,
        description: "Study political systems and international relations, with an optional internship opportunity."
      },
      { 
        name: 'BA Urdu', 
        firstYearFee: 13800,
        totalFee: 40800,
        duration: "3 Years", 
        path: "/course/ba-urdu", 
        isInternship: true,
        hasLimitedClasses: true,
        description: "Delve into the richness of Urdu literature, with an optional internship for practical experience."
      },
    ]
  }
];

const formatter = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 });

const ProgramCard = ({ program, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.04, ease: 'easeOut' }}
      className="relative bg-card/50 backdrop-blur-lg rounded-xl border border-border p-6 flex flex-col group overflow-hidden shadow-lg shadow-black/5 glow-border"
    >
      <div className="relative flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-4">
            <div className="flex items-center space-x-3">
              <div className="bg-primary/10 p-3 rounded-full group-hover:bg-primary transition-all duration-300">
                <Book className="text-primary h-6 w-6 group-hover:text-white transition-all duration-300" />
              </div>
              <h3 className="text-xl font-bold text-foreground transition-colors duration-300 group-hover:text-primary">{program.name}</h3>
            </div>
            <div className='flex items-center gap-2'>
              {program.isInternship && (
                <div className="text-xs bg-green-500/10 text-green-400 font-semibold py-1 px-2 rounded-full whitespace-nowrap">
                  Optional Internship
                </div>
              )}
            </div>
        </div>
        
        <p className="text-sm text-muted-foreground mb-6 flex-grow">{program.description}</p>
        
        <div className="space-y-4 mb-6">
          <div className="flex items-center space-x-3 text-muted-foreground">
            <Clock className="h-5 w-5 text-primary flex-shrink-0" />
            <span>{program.duration}</span>
          </div>
          {program.hasLimitedClasses && (
             <div className="flex items-center space-x-3 text-muted-foreground">
                <Info className="h-5 w-5 text-yellow-500 flex-shrink-0" />
                <span>Limited live/recorded classes</span>
            </div>
          )}
          {program.firstYearFee && (
            <div className="flex items-center space-x-3 text-muted-foreground">
              <IndianRupee className="h-5 w-5 text-primary flex-shrink-0" />
              <div className="flex flex-col">
                <span className="font-bold text-foreground">{formatter.format(program.firstYearFee)} First Year Fee</span>
                <span className="text-xs">Total Fee: {formatter.format(program.totalFee)}</span>
              </div>
            </div>
          )}
        </div>
      
        <Button asChild className="w-full mt-auto bg-primary/90 hover:bg-primary group-hover:scale-105 transition-all duration-300">
          <Link to={program.path}>
            Explore Program <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </Button>
      </div>
    </motion.div>
  );
};

const WhyUgOnline = () => {
    const benefits = [
        { icon: GraduationCap, title: 'Flexible Foundation', description: 'Build a strong academic base without putting your life on hold. Study anytime, anywhere, and balance education with other commitments.' },
        { icon: Briefcase, title: 'Career-Ready Skills', description: 'Gain practical, in-demand skills that employers are looking for. Our programs are designed to prepare you for the modern workforce.' },
        { icon: Network, title: 'Global Classroom', description: 'Connect with a diverse community of learners and educators from around the world, broadening your perspective and network.' }
    ];

    return (
        <section className="py-24 bg-secondary/50 relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-pattern opacity-30"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 to-transparent"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
                        Why Pursue an <span className="text-primary">Undergraduate Degree Online?</span>
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                        Start your career journey with a flexible, affordable, and high-quality online education.
                    </p>
                </motion.div>
                <div className="grid md:grid-cols-3 gap-8">
                    {benefits.map((benefit, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
                            className="bg-card/80 backdrop-blur-sm p-8 rounded-xl border border-border text-center shadow-lg hover:shadow-primary/20 hover:-translate-y-2 transition-all duration-300"
                        >
                            <div className="inline-block bg-primary/10 p-4 rounded-full mb-6 ring-4 ring-primary/20">
                                <benefit.icon className="h-8 w-8 text-primary" />
                            </div>
                            <h3 className="text-xl font-bold text-foreground mb-2">{benefit.title}</h3>
                            <p className="text-muted-foreground">{benefit.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

const UgProgramsPage = () => {
  return (
    <>
      <Helmet>
        <title>Undergraduate (UG) Programs - Edulease EdTech</title>
        <meta name="description" content="Explore our comprehensive range of UGC-compliant undergraduate (UG) programs designed for online learning." />
      </Helmet>
      <div className="pt-24 pb-20 bg-background relative overflow-hidden">
        <MotionCanvas />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="text-center mb-16 pt-8"
          >
            <motion.h1 
              className="text-4xl md:text-6xl font-extrabold text-foreground mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary via-amber-400 to-yellow-500"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5, ease: 'easeOut' }}
            >
              Undergraduate Programs
            </motion.h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Build a strong foundation for your career with our flexible and fully-recognised online UG degrees.
            </p>
          </motion.div>
          
          {programClusters.map((cluster, clusterIndex) => (
            <div key={clusterIndex} className="mb-16">
              <motion.h2 
                className="text-2xl md:text-3xl font-bold text-foreground mb-8 text-center border-b-2 border-primary/50 pb-2"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
              >
                {cluster.clusterName}
              </motion.h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {cluster.programs.map((prog, index) => (
                  <ProgramCard key={index} program={prog} index={index} />
                ))}
              </div>
            </div>
          ))}

          <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3, ease: 'easeOut' }}
              className="mt-16 bg-card/50 backdrop-blur-sm border border-border rounded-lg p-6 flex items-center justify-center text-center max-w-4xl mx-auto"
          >
              <Info className="h-6 w-6 text-primary mr-4 flex-shrink-0" />
              <p className="text-sm text-muted-foreground">
                  Course structure and syllabus may undergo slight changes; please contact us before confirming admission.
              </p>
          </motion.div>
        </div>
      </div>
      <WhyUgOnline />
    </>
  );
};

export default UgProgramsPage;
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Award, BookOpen, Calendar, DollarSign, Target, Briefcase, ArrowRight, Cpu, Info, X, School, BrainCircuit, BarChart } from 'lucide-react';
import IitPage3DModel from '@/components/common/IitPage3DModel';
import { iitPrograms } from '@/data/iit-programs';
import CareerOpportunities from '@/components/common/CareerOpportunities';
import { cn } from '@/lib/utils';

const iconMap = {
  "Program Format": <Cpu className="h-5 w-5 text-primary" />,
  "Eligibility": <Award className="h-5 w-5 text-primary" />,
  "Duration": <Calendar className="h-5 w-5 text-primary" />,
  "Exam Pattern": <BookOpen className="h-5 w-5 text-primary" />,
  "Fee Structure": <DollarSign className="h-5 w-5 text-primary" />,
  "Additional Features": <Target className="h-5 w-5 text-primary" />,
};

const ProgramCard = ({ program, onOpen }) => {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = clientX - left;
    const y = clientY - top;
    const rotateX = (y - height / 2) / (height / 2) * -8;
    const rotateY = (x - width / 2) / (width / 2) * 8;
    
    if (cardRef.current) {
      cardRef.current.style.setProperty('--rotateX', `${rotateX}deg`);
      cardRef.current.style.setProperty('--rotateY', `${rotateY}deg`);
    }
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.setProperty('--rotateX', '0deg');
      cardRef.current.style.setProperty('--rotateY', '0deg');
    }
  };

  return (
    <div 
      ref={cardRef} 
      className="card-3d-hover relative"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <button 
        onClick={() => onOpen(program)}
        className="aurora-border bg-card/60 backdrop-blur-lg rounded-2xl p-6 border border-border/50 shadow-lg text-left flex flex-col h-full w-full"
      >
        <div className="flex-grow">
          <h3 className="text-xl font-bold text-foreground mb-2">{program.title}</h3>
          <p className="text-sm text-muted-foreground">{program.category}</p>
        </div>
        <div className="mt-4 flex justify-end">
            <span className="text-primary font-semibold text-sm flex items-center group">
                Explore <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </span>
        </div>
      </button>
    </div>
  );
};

const ProgramDetailsModal = ({ program, isOpen, onClose }) => {
  const handleEnquireClick = useCallback((e) => {
    e.stopPropagation();
    window.open('https://wa.me/919495710181', '_blank', 'noopener,noreferrer');
  }, []);

  if (!program) return null;

  const programDetails = [
    { label: "Program Format", value: program.format },
    { label: "Eligibility", value: program.eligibility },
    { label: "Duration", value: program.duration },
    { label: "Exam Pattern", value: program.examPattern },
    { label: "Fee Structure", value: program.fee },
    { label: "Additional Features", value: program.features },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl w-full max-h-[90vh] bg-card/80 backdrop-blur-xl border-border/50 shadow-2xl flex flex-col p-0">
        <div className="p-6 sm:p-8 overflow-y-auto">
          <h3 className="text-2xl font-bold text-foreground mb-2 pr-8">{program.title}</h3>
          <p className="text-muted-foreground mb-6">{program.category}</p>
          
          <div className="space-y-4">
              {programDetails.map(detail => (
              <div key={detail.label} className="flex items-start space-x-3">
                  <div className="flex-shrink-0 mt-1">{iconMap[detail.label]}</div>
                  <div>
                    <p className="font-semibold text-muted-foreground text-sm">{detail.label}</p>
                    <p className="text-foreground">{detail.value}</p>
                  </div>
              </div>
              ))}
          </div>
          <CareerOpportunities careers={program.careerProspects} />
          <Button onClick={handleEnquireClick} className="w-full mt-8 bg-primary hover:bg-amber-500 text-black font-bold">
              Enquire Now <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

const IitProgramsPage = () => {
  const [selectedProgram, setSelectedProgram] = useState(null);

  const executiveMTechPrograms = iitPrograms.filter(p => p.category === 'Executive MTech');
  const eMastersPrograms = iitPrograms.filter(p => p.category === 'eMasters');
  const executiveMbaPrograms = iitPrograms.filter(p => p.category === 'Executive MBA');

  const allPrograms = [
    { title: "Executive M.Tech Programs", programs: executiveMTechPrograms, icon: BrainCircuit },
    { title: "eMasters Programs", programs: eMastersPrograms, icon: School },
    { title: "Executive MBA Programs", programs: executiveMbaPrograms, icon: BarChart },
  ]
  
  const openModal = useCallback((program) => {
    setSelectedProgram(program);
  }, []);

  const closeModal = useCallback(() => {
    setSelectedProgram(null);
  }, []);
  
  return (
    <>
      <Helmet>
        <title>IIT Programs - Edulease EdTech</title>
        <meta name="description" content="Explore exclusive Executive MTech, eMasters, and Executive MBA programs offered in collaboration with Indian Institutes of Technology (IITs)." />
      </Helmet>
      <div className="pt-24 pb-20 bg-background relative overflow-hidden min-h-screen">
        <IitPage3DModel />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="text-center mb-20 pt-8"
          >
            <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-4">
              Exclusive Programs from <span className="text-primary">IITs</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Advance your career with prestigious Executive M.Tech, eMasters, and Executive MBA programs from Indian Institutes of Technology.
            </p>
          </motion.div>
          
          <div className="space-y-20">
            {allPrograms.map(section => (
               <motion.section 
                    key={section.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4 }}
                >
                  <div className="flex justify-center items-center mb-10">
                      <div className="bg-primary/10 p-3 rounded-full mr-4">
                        <section.icon className="h-8 w-8 text-primary" />
                      </div>
                      <h2 className="text-3xl font-bold text-foreground">{section.title}</h2>
                  </div>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {section.programs.map((prog, index) => (
                      <motion.div 
                        key={prog.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                      >
                        <ProgramCard 
                          program={prog} 
                          onOpen={openModal} 
                        />
                      </motion.div>
                    ))}
                  </div>
              </motion.section>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="mt-20 bg-card/50 backdrop-blur-sm border border-border/50 rounded-lg p-6 flex items-center justify-center text-center max-w-4xl mx-auto"
          >
              <Info className="h-6 w-6 text-primary mr-4 flex-shrink-0" />
              <p className="text-sm text-muted-foreground">
                  Seats are limited for these exclusive programs. Institutions and prospective students should enquire with us before proceeding with admission to confirm availability.
              </p>
          </motion.div>
        </div>

        <ProgramDetailsModal isOpen={!!selectedProgram} program={selectedProgram} onClose={closeModal} />
      </div>
    </>
  );
};

export default IitProgramsPage;
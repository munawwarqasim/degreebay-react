import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import CareerOpportunities from '@/components/common/CareerOpportunities';
import { BookOpen, Calendar, Check, Target, Star, Briefcase, MonitorPlay, ArrowRight } from 'lucide-react';
import MotionCanvas from '@/components/common/MotionCanvas';

const GenericCoursePage = ({ courseData }) => {
  const handleEnquireClick = () => {
    window.open('https://wa.me/919495710181', '_blank', 'noopener,noreferrer');
  };

  const {
    title,
    category,
    description,
    about,
    eligibility,
    duration,
    examFormat,
    totalCredits,
    fees,
    objectives,
    semesters,
    careerOpportunities,
    isWLP,
    isInternship,
    hasLimitedClasses
  } = courseData;

  const cardRef = React.useRef(null);

  return (
    <>
      <Helmet>
        <title>{title} - Edulease EdTech</title>
        <meta name="description" content={`Detailed information on the ${title} program offered online through Edulease EdTech.`} />
      </Helmet>
      <div className="pt-24 pb-20 bg-background relative overflow-hidden">
        <MotionCanvas />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-card/80 backdrop-blur-lg border border-border rounded-xl p-8 shadow-2xl text-center mb-12"
          >
            <div className="flex flex-col items-center justify-center">
              <span className="text-primary font-semibold">{category}</span>
              <div className="flex items-center gap-2 mt-2">
                {isWLP && (
                    <div className="inline-block bg-primary/10 text-primary font-semibold py-1 px-3 rounded-full text-sm">
                        Work Linked Program (WLP)
                    </div>
                )}
                {isInternship && (
                    <div className="inline-block bg-green-500/10 text-green-400 font-semibold py-1 px-3 rounded-full text-sm">
                        Optional Internship
                    </div>
                )}
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold mt-2 text-foreground">
              {title}
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto mt-4">
              {description}
            </p>
          </motion.div>

          <div className="bg-card/80 backdrop-blur-md rounded-xl p-8 border border-border shadow-lg">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <h2 className="text-2xl font-bold text-primary mb-4 flex items-center"><BookOpen className="mr-3 h-6 w-6" /> About the Program</h2>
                <p className="text-muted-foreground mb-4">
                  {about}
                </p>
              </div>
              <div className="bg-secondary/50 p-6 rounded-lg border border-border">
                <h3 className="text-xl font-bold text-foreground mb-4">Key Information</h3>
                <div className="space-y-3 text-foreground/80">
                    {eligibility && <div className="flex items-start"><Check className="h-5 w-5 text-primary mr-3 flex-shrink-0 mt-1" /><span><strong className="font-semibold text-foreground">Eligibility:</strong> {eligibility}</span></div>}
                    {duration && <div className="flex items-start"><Calendar className="h-5 w-5 text-primary mr-3 flex-shrink-0 mt-1" /><span><strong className="font-semibold text-foreground">Duration:</strong> {duration}</span></div>}
                    {fees && <div className="flex items-start"><Calendar className="h-5 w-5 text-primary mr-3 flex-shrink-0 mt-1" /><span><strong className="font-semibold text-foreground">Fees:</strong> {fees}</span></div>}
                    {examFormat && <div className="flex items-start"><Star className="h-5 w-5 text-primary mr-3 flex-shrink-0 mt-1" /><span><strong className="font-semibold text-foreground">Exam Format:</strong> {examFormat}</span></div>}
                    {totalCredits && <div className="flex items-start"><BookOpen className="h-5 w-5 text-primary mr-3 flex-shrink-0 mt-1" /><span><strong className="font-semibold text-foreground">Total Credits:</strong> {totalCredits}</span></div>}
                    {isWLP && <div className="flex items-start"><Briefcase className="h-5 w-5 text-primary mr-3 flex-shrink-0 mt-1" /><span><strong className="font-semibold text-foreground">Internship:</strong> Paid internship option available. Subject to T&C.</span></div>}
                    {isInternship && <div className="flex items-start"><Briefcase className="h-5 w-5 text-primary mr-3 flex-shrink-0 mt-1" /><span><strong className="font-semibold text-foreground">Internship:</strong> Optional, T&Cs apply.</span></div>}
                    {hasLimitedClasses && <div className="flex items-start"><MonitorPlay className="h-5 w-5 text-primary mr-3 flex-shrink-0 mt-1" /><span><strong className="font-semibold text-foreground">Learning Mode:</strong> Focused self-study with limited live/recorded classes.</span></div>}
                </div>
                <Button onClick={handleEnquireClick} className="w-full mt-6 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors group">Enquire Now <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" /></Button>
              </div>
            </div>

            {objectives && objectives.length > 0 && (
              <div className="mt-12">
                  <h2 className="text-2xl font-bold text-primary mb-4 flex items-center"><Target className="mr-3 h-6 w-6" /> Program Objectives</h2>
                  <div className="grid md:grid-cols-2 gap-x-8 gap-y-4">
                      {objectives.map((obj, i) => (
                          <motion.div 
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3, delay: i * 0.03 }}
                            className="flex items-start space-x-3">
                              <Check className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                              <p className="text-muted-foreground">{obj}</p>
                          </motion.div>
                      ))}
                  </div>
              </div>
            )}
            
            <CareerOpportunities careers={careerOpportunities} />

            {semesters && semesters.length > 0 && (
              <div className="mt-12">
                <h2 className="text-2xl font-bold text-primary mb-6 text-center">Program Structure</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {semesters.map((sem, index) => (
                     <motion.div
                      key={sem.name}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.04 }}
                      className="bg-secondary/50 p-6 rounded-lg border border-border flex flex-col"
                    >
                      <h3 className="text-xl font-bold text-foreground mb-4">{sem.name}</h3>
                      <div className="space-y-3 flex-grow">
                        {sem.subjects.map(sub => (
                          <div key={sub.code || sub.title} className="text-sm text-muted-foreground border-b border-border/50 pb-2 last:border-b-0">
                            <p className="font-semibold text-foreground">{sub.title}</p>
                            {sub.credits && <p>Credits: {sub.credits}</p>}
                            {sub.code && <p>Code: {sub.code}</p>}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default GenericCoursePage;
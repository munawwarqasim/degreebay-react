import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { BarChart, DollarSign, Truck, Users, ArrowRight, BookOpen } from 'lucide-react';

const specializations = [
  { name: 'Marketing', icon: BarChart, color: 'text-blue-500', bgColor: 'bg-blue-500/10' },
  { name: 'Finance', icon: DollarSign, color: 'text-green-500', bgColor: 'bg-green-500/10' },
  { name: 'Logistics and Supply Chain Management', icon: Truck, color: 'text-orange-500', bgColor: 'bg-orange-500/10' },
  { name: 'Human Resource Management', icon: Users, color: 'text-purple-500', bgColor: 'bg-purple-500/10' },
];

const semesters = [
  {
    name: "Semester I",
    totalCredits: 23,
    subjects: [
      { code: "MBA 101", title: "Management Process & Organisational Behavior", credits: 4 },
      { code: "MBA 102", title: "Quantitative Methods", credits: 4 },
      { code: "MBA 103", title: "Managerial Economics", credits: 4 },
      { code: "MBA 104", title: "Environment Management", credits: 4 },
      { code: "MBA 105", title: "Managerial Communication", credits: 4 },
      { code: "MBA 106", title: "Accounting for Managers", credits: 3 },
    ],
  },
  {
    name: "Semester II",
    totalCredits: 25,
    subjects: [
      { code: "MBA 201", title: "Marketing Management", credits: 4 },
      { code: "MBA 202", title: "Financial Management", credits: 4 },
      { code: "MBA 203", title: "Human Resource Management", credits: 4 },
      { code: "MBA 204", title: "Production & Operation Management", credits: 4 },
      { code: "MBA 205", title: "Research Methodology", credits: 4 },
      { code: "MBA 206", title: "International Business", credits: 2 },
      { code: "MBA 207", title: "Management Information Systems & Computer Application", credits: 3 },
    ],
  },
  {
    name: "Semester III",
    totalCredits: 22,
    subjects: [
      { code: "MBA 301", title: "Business Policy & Strategic Management", credits: 4 },
      { code: "MBA 302", title: "Business Legislations", credits: 4 },
      { title: "Internal Electives (Any Three)", credits: 12 },
      { code: "MBA 307", title: "Viva-Voce", credits: 2 },
    ],
  },
  {
    name: "Semester IV",
    totalCredits: 22,
    subjects: [
      { code: "MBA 401", title: "Entrepreneurship Development", credits: 4 },
      { code: "MBA 402", title: "Corporate Evolution and Strategic Management", credits: 4 },
      { title: "Internal Electives (Any Two)", credits: 8 },
      { code: "MBA 406", title: "Project Study", credits: 4 },
      { code: "MBA 407", title: "Viva-Voce", credits: 2 },
    ],
  },
];

const MbaPage = () => {
    const handleEnquireClick = () => {
        window.open('https://wa.me/919495710181', '_blank', 'noopener,noreferrer');
    };

  return (
    <>
      <Helmet>
        <title>Master of Business Administration (MBA) - Edulease EdTech</title>
        <meta name="description" content="Explore our industry-aligned MBA with specializations in Marketing, Finance, SCM, and HR." />
      </Helmet>
      <div className="bg-background">
        <div className="relative pt-40 pb-20 bg-gradient-to-b from-secondary to-background">
          <div className="absolute inset-0 bg-grid-pattern opacity-50"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-6xl font-extrabold text-foreground">
                Master of Business Administration (MBA)
              </h1>
              <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
                Accelerate your career with our industry-aligned MBA, designed for ambitious professionals and aspiring leaders. This program bridges academic knowledge with real-world experience.
              </p>
              <Button onClick={handleEnquireClick} size="lg" className="mt-8 group">
                Enquire Now <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </div>
        </div>

        <div className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-foreground">Choose Your Specialization</h2>
              <p className="mt-2 text-muted-foreground">Tailor your MBA to your career goals with our range of industry-focused electives.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {specializations.map((spec, index) => (
                <motion.div
                  key={spec.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`p-8 rounded-xl text-center transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 bg-card border border-border`}
                >
                  <div className={`inline-block p-4 rounded-full shadow-md mb-4 ${spec.bgColor}`}>
                    <spec.icon className={`h-10 w-10 ${spec.color}`} />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{spec.name}</h3>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="py-20 bg-secondary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-foreground">Program Syllabus</h2>
              <p className="mt-2 text-muted-foreground">A comprehensive curriculum designed to build strategic business acumen.</p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {semesters.map((sem, index) => (
                <motion.div
                  key={sem.name}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: index * 0.1 }}
                  className="bg-card p-8 rounded-xl shadow-lg border border-border"
                >
                  <h3 className="text-2xl font-bold text-primary mb-4">{sem.name} <span className="text-muted-foreground font-medium text-lg">(Total Credits: {sem.totalCredits})</span></h3>
                  <ul className="space-y-3">
                    {sem.subjects.map((sub) => (
                      <li key={sub.code || sub.title} className="flex items-start">
                        <BookOpen className="h-5 w-5 text-primary/80 mr-3 mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-semibold text-foreground">{sub.title}</p>
                          {sub.code && <p className="text-sm text-muted-foreground">Code: {sub.code} | Credits: {sub.credits}</p>}
                        </div>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MbaPage;
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Book, Clock, IndianRupee, ArrowRight, BrainCircuit, Target, TrendingUp, Info, Briefcase, GraduationCap, Network } from 'lucide-react';
import { Link } from 'react-router-dom';
import MotionCanvas from '@/components/common/MotionCanvas';

const pgProgramClusters = [
  {
    clusterName: "Business & Management",
    programs: [
      { name: 'MBA', firstYearFee: 48500, totalFee: 96500, duration: "2 Years", path: "/course/mba", description: "A comprehensive program integrating academic learning with professional management skills." },
      { name: 'MBA - Marketing Management', firstYearFee: 27130, totalFee: 54050, duration: "2 Years", path: "/course/mba-marketing", description: "Become an expert in creating, communicating, and delivering value to customers in the digital age." },
      { name: 'MBA - Financial Management', firstYearFee: 27130, totalFee: 54050, duration: "2 Years", path: "/course/mba-finance", description: "Gain expertise in financial analysis, investment strategies, and corporate finance." },
      { name: 'MBA - Logistics & Supply Chain Management', firstYearFee: 27130, totalFee: 54050, duration: "2 Years", path: "/course/mba-logistics", description: "Master the flow of goods and services from origin to consumption in a globalized world." },
      { name: 'MBA - Entrepreneurship', firstYearFee: 27130, totalFee: 54050, duration: "2 Years", path: "/course/mba-entrepreneurship", description: "Cultivate the skills to launch, manage, and scale a successful business venture." },
      { name: 'MBA - Big Data Analytics', firstYearFee: 27130, totalFee: 54050, duration: "2 Years", path: "/course/mba-bigdata", description: "Leverage the power of data to drive strategic business decisions and gain a competitive edge." },
      { name: 'Master of Human Resource Management (MA HRM)', firstYearFee: 14550, totalFee: 28100, duration: "2 Years", path: "/course/mhrm", description: "Specialize in HR functions, talent acquisition, and organizational development." },
      { name: 'M.Com', firstYearFee: 10350, totalFee: 19700, duration: "2 Years", path: "/course/mcom", description: "Enhance your expertise in commerce, accounting, and business practices." },
      { name: 'M.Com E-Commerce', firstYearFee: 22150, totalFee: 44090, duration: "2 Years", path: "/course/mcom-e-commerce", description: "A specialized M.Com focusing on the strategies and technologies of electronic commerce." },
    ]
  },
  {
    clusterName: "Technology & Data Science",
    programs: [
      { name: 'MCA', firstYearFee: 33500, totalFee: 66500, duration: "2 Years", path: "/course/mca", description: "A comprehensive program to build a strong foundation in computer applications and software development." },
      { name: 'MSc Mathematics', firstYearFee: 42800, totalFee: 82600, duration: "2 Years", path: "/course/msc-mathematics", description: "Deepen your knowledge in algebra, calculus, and statistical methods for roles in data science and analytics." },
    ]
  },
  {
    clusterName: "Humanities & Social Sciences",
    programs: [
      { name: 'MA Political Science', firstYearFee: 10350, totalFee: 19700, duration: "2 Years", path: "/course/ma-political-science", description: "Explore political theory, governance, and international relations for careers in civil services or policy analysis." },
      { name: 'MA Economics', firstYearFee: 10350, totalFee: 19700, duration: "2 Years", path: "/course/ma-economics", description: "Gain deep insights into economic theories, policies, and research methods for roles in finance and development." },
      { name: 'MA English', firstYearFee: 10350, totalFee: 19700, duration: "2 Years", path: "/course/ma-english", description: "Study literature, critical theory, and advanced language skills for careers in media, publishing, or education." },
      { name: 'MA History', firstYearFee: 15800, totalFee: 31300, duration: "2 Years", path: "/course/ma-history", isInternship: true, description: "Explore modern world history, ancient civilizations, and pivotal moments in India's national movement." },
      { name: 'MA Hindi', firstYearFee: 15800, totalFee: 31300, duration: "2 Years", path: "/course/ma-hindi", isInternship: true, description: "Delve into the richness of Hindi language, literature, and poetics, from ancient texts to modern criticism." },
      { name: 'MA Urdu', firstYearFee: 15800, totalFee: 31300, duration: "2 Years", path: "/course/ma-urdu", isInternship: true, description: "Immerse yourself in the elegance of Urdu poetry and prose, studying its history, genres, and literary giants." },
      { name: 'MA in Islamic Studies', firstYearFee: 14500, totalFee: 28500, duration: "2 Years", path: "/course/ma-islamic-studies", description: "A comprehensive study of Islamic civilization, thought, and contemporary issues." },
      { name: 'MA Journalism and Mass Communication (JMC)', firstYearFee: 11400, totalFee: 21800, duration: "2 Years", path: "/course/ma-journalism-mass-communication", description: "Master digital media, public relations, and journalism practices for careers in media and content creation." },
      { name: 'MA Education', firstYearFee: 18950, totalFee: 37690, duration: "2 Years", path: "/course/ma-education", description: "Understand education systems, pedagogy, and curriculum design for leadership roles in academic environments." },
    ]
  }
];

const formatter = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 });

const ProgramCard = ({ program, index }) => {
  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": program.name,
    "description": program.description,
    "provider": {
      "@type": "Organization",
      "name": "Edulease EdTech",
      "url": "https://eduleaseedtech.com"
    }
  };

  return (
    <>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(courseSchema)}</script>
      </Helmet>
      <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.2, delay: index * 0.02, ease: 'easeOut' }}
          className="relative bg-card/80 backdrop-blur-md rounded-xl border border-border flex flex-col group overflow-hidden shadow-lg shadow-black/5 glow-border"
          role="article"
          aria-labelledby={`program-title-${index}`}
      >
        <div className="flex flex-col h-full p-6">
          <div className="flex-grow">
            <div className="flex justify-between items-start mb-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-primary/10 p-2 rounded-full">
                    <Book className="text-primary h-5 w-5" />
                  </div>
                  <h3 id={`program-title-${index}`} className="text-xl font-bold text-foreground">{program.name}</h3>
                </div>
                <div className="flex items-center gap-2">
                  {program.isInternship && (
                    <div className="text-xs bg-green-500/10 text-green-400 font-semibold py-1 px-2 rounded-full whitespace-nowrap">
                      Optional Internship
                    </div>
                  )}
                </div>
            </div>
            
            <p className="text-sm text-muted-foreground mb-6 flex-grow">{program.description}</p>
            
            <div className="space-y-4 mb-6">
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Clock className="h-5 w-5 text-primary flex-shrink-0" />
                <span>{program.duration}</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <IndianRupee className="h-5 w-5 text-primary flex-shrink-0" />
                <div className="flex flex-col">
                  <span className="font-bold text-foreground">{formatter.format(program.firstYearFee)} First Year Fee</span>
                  <span className="text-xs">Total Fee: {formatter.format(program.totalFee)}</span>
                </div>
              </div>
            </div>
          </div>
          <Link to={program.path} className="w-full mt-auto bg-primary/90 group-hover:bg-primary transition-all duration-300 text-primary-foreground font-semibold py-2 px-4 rounded-md flex items-center justify-center cursor-pointer">
              Explore Program <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </motion.div>
    </>
  );
};

const WhyPgOnline = () => {
    const benefits = [
        { icon: BrainCircuit, title: 'Deep Specialization', description: 'Dive deep into your chosen field with advanced curriculum and research opportunities, becoming a true subject matter expert.' },
        { icon: Target, title: 'Career Acceleration', description: 'A postgraduate degree signals advanced expertise, unlocking senior roles, higher salaries, and leadership opportunities.' },
        { icon: TrendingUp, title: 'Enhanced Earning Potential', description: 'Postgraduate degree holders consistently earn significantly more over their careers than those with only a bachelor\'s degree.' }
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
                        Why Pursue a <span className="text-primary">Postgraduate Degree Online?</span>
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                        Elevate your expertise and career prospects with the flexibility and focus of online learning.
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

const PgProgramsPage = () => {
  return (
    <>
      <Helmet>
        <title>Postgraduate (PG) Programs - Edulease EdTech</title>
        <meta name="description" content="Advance your career with our accredited online postgraduate (PG) programs." />
        <link rel="canonical" href="https://eduleaseedtech.com/pg-programs" />
      </Helmet>
      <div className="pt-24 pb-20 bg-background relative overflow-hidden">
        <MotionCanvas />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="text-center mb-16 pt-8"
          >
            <h1 className="text-4xl md:text-6xl font-extrabold text-foreground mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary via-amber-400 to-yellow-500">
              Postgraduate Programs
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Specialize in your field of interest with our advanced, fully online PG degrees.
            </p>
          </motion.div>

          {pgProgramClusters.map((cluster, clusterIndex) => (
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
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.2, ease: 'easeOut' }}
              className="mt-16 bg-card/50 backdrop-blur-sm border border-border rounded-lg p-6 flex items-center justify-center text-center max-w-4xl mx-auto"
          >
              <Info className="h-6 w-6 text-primary mr-4 flex-shrink-0" />
              <p className="text-sm text-muted-foreground">
                  Course structure and syllabus may undergo slight changes; please contact us before confirming admission.
              </p>
          </motion.div>
        </div>
      </div>
      <WhyPgOnline />
    </>
  );
};

export default PgProgramsPage;
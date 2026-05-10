import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { BookOpen, Calendar, Check, Target, Star, ArrowRight } from 'lucide-react';

const semesters = [
  {
    name: "Semester I",
    subjects: [
      { code: 101, title: "General English – 1", credits: 6 },
      { code: 102, title: "Telugu-1/Hindi-1/Sanskrit-1/Communicative English", credits: 6 },
      { code: 103, title: "F C- 1 : Contemporary India", credits: 4 },
      { code: 104, title: "Introduction to Computers", credits: 4 },
    ],
  },
  {
    name: "Semester II",
    subjects: [
      { code: 201, title: "History & Culture of India up to 1526 AD", credits: 6 },
      { code: 202, title: "History & Culture of India (1526 to 1950)", credits: 6 },
      { code: 203, title: "Introduction to Political science", credits: 4 },
      { code: 204, title: "Micro Economics", credits: 6 },
    ],
  },
  {
    name: "Semester III",
    subjects: [
        { code: 301, title: "General English – 2", credits: 6 },
        { code: 302, title: "Telugu-2/Hindi-2/Sanskrit-2/-Business Communication", credits: 6 },
        { code: 303, title: "FC-2: Science and Technology & Development", credits: 6 },
        { code: 304, title: "FC-3 : Environmental Studies", credits: 6 },
    ]
  },
  {
    name: "Semester IV",
    subjects: [
        { code: 401, title: "Macroeconomic analysis", credits: 6 },
        { code: 402, title: "Basic Organs of the Government", credits: 4 },
        { code: 403, title: "Political Thought", credits: 6 },
        { code: 404, title: "Indian Economy", credits: 6 },
    ]
  },
  {
    name: "Semester V",
    subjects: [
        { code: 501, title: "History & culture of Andhra (from 1512 to 1956 AD) - 1", credits: 4 },
        { code: 502, title: "Public Finance and International Economics-1", credits: 4 },
        { code: 503, title: "Indian Government and Politics", credits: 6 },
        { code: 504, title: "History of Modern World (from 1453 AD to 1945 AD) - 1", credits: 4 },
    ]
  },
  {
    name: "Semester VI",
    subjects: [
        { code: 601, title: "History & culture of Andhra (from 1512 to 1956 AD) - 2", credits: 4 },
        { code: 602, title: "Public Finance and International Economics- 2", credits: 4 },
        { code: 603, title: "Government and Politics of Andhra Pradesh", credits: 6 },
        { code: 604, title: "History of Modern World (from 1453 AD to 1945 AD) - 2", credits: 4 },
    ]
  },
];

const objectives = [
    "To develop a comprehensive understanding of historical events, economic theories, and political principles.",
    "To foster critical thinking skills and analytical abilities to analyze complex socio-economic and political issues.",
    "To explore the interconnectedness between history, economics, and politics to gain a holistic perspective on global affairs.",
    "To prepare students for careers in academia, public policy, research, and related fields.",
    "To enhance communication and research skills through writing papers and presenting findings."
];

const CourseDetailPage = () => {
    const handleEnquireClick = () => {
        window.open('https://wa.me/919495710181', '_blank', 'noopener,noreferrer');
    };

  return (
    <>
      <Helmet>
        <title>BA (History, Economics, Politics) - Edulease EdTech</title>
        <meta name="description" content="Detailed information on the BA (History, Economics, Politics) undergraduate program offered online through Edulease EdTech." />
      </Helmet>
      <div className="pt-32 pb-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <span className="text-primary font-semibold">Undergraduate Program</span>
            <h1 className="text-4xl md:text-5xl font-extrabold mt-2 text-slate-900">
              BA (History, Economics, Politics)
            </h1>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto mt-4">
              A multidisciplinary study of the social, political, and economic forces that shape our world.
            </p>
          </motion.div>

          <div className="bg-white rounded-xl p-8 border border-slate-200 shadow-lg">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <h2 className="text-2xl font-bold text-primary mb-4 flex items-center"><BookOpen className="mr-3 h-6 w-6" /> About the Program</h2>
                <p className="text-slate-600 mb-4">
                  The course BA (History, Economics, Politics) is an undergraduate academic program that offers a comprehensive and multidisciplinary study of three crucial disciplines. This course aims to provide students with a well-rounded understanding of the social, political, and economic forces that have shaped and continue to shape societies and nations.
                </p>
                <p className="text-slate-600">
                  Andhra University has combined these three disciplines online where students are encouraged to develop a holistic perspective on societal development, political decision-making, and economic policies. They learn to analyze issues from different angles, fostering critical thinking and problem-solving skills.
                </p>
              </div>
              <div className="bg-primary/5 p-6 rounded-lg border border-primary/20">
                <h3 className="text-xl font-bold text-slate-800 mb-4">Key Information</h3>
                <div className="space-y-3">
                    <div className="flex items-center"><Check className="h-5 w-5 text-primary mr-3" /><span><strong className="font-semibold text-slate-700">Eligibility:</strong> 10+2 or equivalent</span></div>
                    <div className="flex items-center"><Calendar className="h-5 w-5 text-primary mr-3" /><span><strong className="font-semibold text-slate-700">Duration:</strong> 3 Years</span></div>
                    <div className="flex items-center"><Star className="h-5 w-5 text-primary mr-3" /><span><strong className="font-semibold text-slate-700">Exam Format:</strong> Online MCQ</span></div>
                    <div className="flex items-center"><BookOpen className="h-5 w-5 text-primary mr-3" /><span><strong className="font-semibold text-slate-700">Total Credits:</strong> 124</span></div>
                </div>
                <Button onClick={handleEnquireClick} className="w-full mt-6 group">
                  Enquire Now <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>

            <div className="mt-12">
                <h2 className="text-2xl font-bold text-primary mb-4 flex items-center"><Target className="mr-3 h-6 w-6" /> Program Objectives</h2>
                <div className="grid md:grid-cols-2 gap-x-8 gap-y-4">
                    {objectives.map((obj, i) => (
                        <motion.div 
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: i * 0.1 }}
                          className="flex items-start space-x-3">
                            <Check className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                            <p className="text-slate-600">{obj}</p>
                        </motion.div>
                    ))}
                </div>
            </div>

            <div className="mt-12">
              <h2 className="text-2xl font-bold text-primary mb-6 text-center">Program Structure</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {semesters.map((sem, index) => (
                  <motion.div
                    key={sem.name}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-primary/5 p-6 rounded-lg border border-primary/20 flex flex-col"
                  >
                    <h3 className="text-xl font-bold text-slate-800 mb-4">{sem.name}</h3>
                    <div className="space-y-3 flex-grow">
                      {sem.subjects.map(sub => (
                        <div key={sub.code} className="text-sm text-slate-600 border-b border-slate-200 pb-2 last:border-b-0">
                          <p className="font-semibold text-slate-700">{sub.title}</p>
                          <p className="text-slate-500">Code: {sub.code} | Credits: {sub.credits}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CourseDetailPage;
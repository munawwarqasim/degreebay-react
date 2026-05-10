import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { BookOpen, Calendar, Check, Target, Star, ArrowRight } from 'lucide-react';

const semesters = [
    { name: "Semester I", subjects: [ { code: 101, title: "General English–1", credits: 6 }, { code: 102, title: "Telugu-1/Hindi-1/Sanskrit-1/Communicative English", credits: 6 }, { code: 103, title: "FC-1 : Contemporary India", credits: 4 }, { code: 104, title: "Introduction to Computers", credits: 4 } ] },
    { name: "Semester II", subjects: [ { code: 201, title: "Fundamentals of Accounting", credits: 4 }, { code: 202, title: "Financial Accounting", credits: 4 }, { code: 203, title: "Business Organization & Management", credits: 6 }, { code: 204, title: "Business Economics", credits: 6 } ] },
    { name: "Semester III", subjects: [ { code: 301, title: "General English–2", credits: 6 }, { code: 302, title: "Telugu-2/Hindi-2/Sanskrit-2/-Business Communication", credits: 6 }, { code: 303, title: "FC-2: Science & Technology", credits: 6 }, { code: 304, title: "FC-3: Environmental Studies", credits: 6 } ] },
    { name: "Semester IV", subjects: [ { code: 401, title: "Advanced Accounting", credits: 6 }, { code: 402, title: "Business Statistics", credits: 6 }, { code: 403, title: "Financial Service–Banking & Insurance", credits: 6 }, { code: 404, title: "Management Accounting", credits: 6 } ] },
    { name: "Semester V", subjects: [ { code: 501, title: "Corporate Accounting", credits: 6 }, { code: 502, title: "Business Law -1", credits: 4 }, { code: 503, title: "Cost & Management Accounting -1", credits: 6 }, { code: 504, title: "Auditing -1", credits: 4 } ] },
    { name: "Semester VI", subjects: [ { code: 601, title: "Advanced Corporate Accounting", credits: 6 }, { code: 602, title: "Business Law -2", credits: 4 }, { code: 603, title: "Cost & Management Accounting -2", credits: 6 }, { code: 604, title: "Auditing -2", credits: 4 } ] }
];

const objectives = [
    "To develop a strong foundation for the students in the different areas of commerce through practical experience and hands-on training.",
    "To develop a strong foundation for the students in the different areas of commerce.",
    "To enhance the scope of employment through industry exposure.",
    "To integrate the skills required for applying the concepts and techniques in the field of commerce.",
    "To make the students of B.Com to develop entrepreneurship skills and take business decisions in an apt manner."
];

const BComCourseDetailPage = () => {
    const handleEnquireClick = () => {
        window.open('https://wa.me/919495710181', '_blank', 'noopener,noreferrer');
    };

  return (
    <>
      <Helmet>
        <title>B.Com - Edulease EdTech</title>
        <meta name="description" content="Detailed information on the Bachelor of Commerce (B.Com) undergraduate program offered online through Edulease EdTech." />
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
              Bachelor of Commerce (B.Com)
            </h1>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto mt-4">
              A comprehensive program covering commerce, business law, accountancy, economics, taxation, and financing.
            </p>
          </motion.div>

          <div className="bg-white rounded-xl p-8 border border-slate-200 shadow-lg">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <h2 className="text-2xl font-bold text-primary mb-4 flex items-center"><BookOpen className="mr-3 h-6 w-6" /> About the Program</h2>
                <p className="text-slate-600 mb-4">
                  B.Com is one of the most popular courses in the commerce stream. Andhra University’s 3-year undergraduate online degree program focuses on commerce, business law, accountancy, economics, taxation, and financing. B.Com provides a good career opportunity for those who want to have a career in management or commerce.
                </p>
                <p className="text-slate-600">
                  During the course, students will gain insights into various aspects of the corporate world, business practices, and entrepreneurial skills. They will also learn to analyze financial data, understand market dynamics, and develop problem-solving abilities to navigate the challenges of the modern business landscape.
                </p>
              </div>
              <div className="bg-primary/5 p-6 rounded-lg border border-primary/20">
                <h3 className="text-xl font-bold text-slate-800 mb-4">Key Information</h3>
                <div className="space-y-3">
                    <div className="flex items-center"><Check className="h-5 w-5 text-primary mr-3" /><span><strong className="font-semibold text-slate-700">Eligibility:</strong> 10+2 or equivalent</span></div>
                    <div className="flex items-center"><Calendar className="h-5 w-5 text-primary mr-3" /><span><strong className="font-semibold text-slate-700">Duration:</strong> 3 Years</span></div>
                    <div className="flex items-center"><Star className="h-5 w-5 text-primary mr-3" /><span><strong className="font-semibold text-slate-700">Exam Format:</strong> Online MCQ</span></div>
                    <div className="flex items-center"><BookOpen className="h-5 w-5 text-primary mr-3" /><span><strong className="font-semibold text-slate-700">Total Credits:</strong> 128</span></div>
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

export default BComCourseDetailPage;
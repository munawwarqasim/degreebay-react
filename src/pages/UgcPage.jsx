import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Book, Globe, Users, GraduationCap, Building, Scale } from 'lucide-react';

const ugcPoints = [
  {
    icon: Scale,
    title: 'Online Degrees Recognised as Equivalent to On-Campus Degrees',
    content: 'The UGC has formally declared that degrees obtained through Online Mode are equivalent to those earned through traditional, campus-based education. This applies to both undergraduate and postgraduate levels, offering students the same academic and professional recognition — provided the program meets all UGC norms.'
  },
  {
    icon: GraduationCap,
    title: 'Pursue Dual Degrees Simultaneously (NEP 2020 Approved)',
    content: 'In line with the National Education Policy (NEP) 2020, students now have the option to pursue two academic degrees at the same time. These can be undertaken in Online, ODL, or Regular formats, offering flexibility and the opportunity to build a stronger, more diverse academic profile — increasing their career prospects in today’s competitive job market.'
  },
  {
    icon: Building,
    title: 'Exclusive Online Access for Indian Nationals Abroad',
    content: 'As per UGC regulations, Indian citizens residing outside the country are eligible to enroll only in Online Mode programs offered by Indian universities. ODL and on-campus formats are not available for this category. This ensures consistent academic delivery and adherence to regulatory guidelines for the Indian diaspora.'
  },
  {
    icon: Globe,
    title: 'Online Learning Pathway for Foreign Nationals',
    content: 'UGC mandates that foreign nationals can access Indian higher education exclusively through Online Mode. This policy guarantees global standardisation in learning quality and reinforces the academic integrity of programs delivered to international students.'
  }
];

const UgcPage = () => {
  return (
    <>
      <Helmet>
        <title>UGC Compliance - Edulease EdTech</title>
        <meta name="description" content="Learn about our strict adherence to UGC regulations for online, ODL, and regular programs, ensuring your degree is fully recognised and equivalent to on-campus qualifications." />
      </Helmet>
      <div className="pt-32 pb-20 bg-grid-pattern bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="inline-block bg-primary/10 p-3 rounded-full mb-4">
              <Users className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">
              UGC Compliance & Recognition
            </h1>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Your assurance of quality, credibility, and global recognition. We are committed to the highest standards of academic integrity as mandated by the University Grants Commission of India.
            </p>
          </motion.div>

          <div className="space-y-12">
            {ugcPoints.map((point, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="flex flex-col md:flex-row items-start gap-8 p-8 bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl shadow-lg"
              >
                <div className="flex-shrink-0 bg-primary/10 p-4 rounded-lg">
                  <point.icon className="h-10 w-10 text-primary" />
                </div>
                <div className="flex-grow">
                  <h2 className="text-2xl font-bold text-slate-800 mb-3">{point.title}</h2>
                  <p className="text-slate-600 leading-relaxed">{point.content}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default UgcPage;
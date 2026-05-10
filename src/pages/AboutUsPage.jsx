import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Building, Target, Users, Globe } from 'lucide-react';

const AboutUsPage = () => {
  return (
    <>
      <Helmet>
        <title>About Us - Edulease EdTech</title>
        <meta name="description" content="Learn about Edulease EdTech's mission to make higher education more accessible, affordable, and future-ready through quality online learning." />
      </Helmet>
      <div className="pt-32 pb-20 bg-[#121212] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
              About <span className="text-amber-400">Edulease EdTech</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-3xl mx-auto">
              Empowering Learners with Recognised Online Education
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <img className="rounded-xl shadow-2xl w-full h-auto" alt="Diverse group of students collaborating online" src="https://images.unsplash.com/photo-1562893492-afd14ae24913" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-bold text-amber-400">Our Commitment</h2>
              <p className="text-gray-300 text-lg">
                At Edulease EdTech, we are committed to delivering high-quality, UGC-compliant undergraduate, postgraduate, and diploma programs entirely through online mode. Our platform provides students with the flexibility to study from anywhere in the world, while maintaining the academic standards and official recognition required for career success and higher studies.
              </p>
              <p className="text-gray-300">
                We collaborate exclusively with reputed central universities, state universities, and NAAC A+ accredited private universities to ensure academic excellence and credibility.
              </p>
            </motion.div>
          </div>

          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Our Mission & Vision</h2>
            <p className="text-lg text-gray-400 max-w-3xl mx-auto">
              To make higher education more accessible, affordable, and future-ready by partnering with institutions that share our commitment to quality and innovation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: 0.05 }}
              className="bg-[#181818] p-8 rounded-xl border border-gray-800 text-center"
            >
              <Building className="h-10 w-10 text-amber-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">University Partnerships</h3>
              <p className="text-gray-400">Collaborating with top-tier universities to ensure academic credibility.</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: 0.1 }}
              className="bg-[#181818] p-8 rounded-xl border border-gray-800 text-center"
            >
              <Target className="h-10 w-10 text-amber-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Quality & Innovation</h3>
              <p className="text-gray-400">A shared commitment to delivering excellent and innovative education.</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: 0.15 }}
              className="bg-[#181818] p-8 rounded-xl border border-gray-800 text-center"
            >
              <Users className="h-10 w-10 text-amber-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Expanding Offerings</h3>
              <p className="text-gray-400">Empowering partners to cater to a wider student base.</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: 0.2 }}
              className="bg-[#181818] p-8 rounded-xl border border-gray-800 text-center"
            >
              <Globe className="h-10 w-10 text-amber-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Global Reach</h3>
              <p className="text-gray-400">Serving working professionals, graduates, and remote learners.</p>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutUsPage;
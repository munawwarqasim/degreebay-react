import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-r from-gray-900 to-gray-800 text-gray-300 py-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
        {/* Company Info */}
        <div className="space-y-4 lg:col-span-1">
          <span className="text-2xl font-bold text-white">EduLease EdTech</span>
          <p className="text-sm leading-relaxed">
            Empowering learners with globally recognized online education, accessible anywhere in the world.
          </p>
          <div className="flex space-x-4">
            <a href="https://www.facebook.com/eduleaseedtech/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-200">
              <Facebook size={20} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-200">
              <Twitter size={20} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-200">
              <Linkedin size={20} />
            </a>
            <a href="https://www.instagram.com/eduleaseedtech/?hl=en" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-200">
              <Instagram size={20} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <span className="text-lg font-semibold text-white mb-4 block">Quick Links</span>
          <ul className="space-y-2">
            <li><Link to="/about-us" className="hover:text-white transition-colors duration-200 text-sm">About Us</Link></li>
            <li><Link to="/ugc-compliance" className="hover:text-white transition-colors duration-200 text-sm">UGC Compliance</Link></li>
            <li><Link to="/media" className="hover:text-white transition-colors duration-200 text-sm">Media & Downloads</Link></li>
            <li><Link to="/notifications" className="hover:text-white transition-colors duration-200 text-sm">Notifications</Link></li>
          </ul>
        </div>
        
        {/* Legal & Policies - New Section */}
        <div>
           <span className="text-lg font-semibold text-white mb-4 block">Legal & Policies</span>
           <ul className="space-y-2">
            <li><Link to="/privacy-policy" className="hover:text-white transition-colors duration-200 text-sm flex items-center"><span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></span>Privacy Policy</Link></li>
            <li><Link to="/policies" className="hover:text-white transition-colors duration-200 text-sm">Policies</Link></li>
            <li><Link to="/terms-conditions-policy" className="hover:text-white transition-colors duration-200 text-sm">Terms & Conditions Policy</Link></li>
            <li><Link to="/terms-and-conditions" className="hover:text-white transition-colors duration-200 text-sm">Terms and Conditions</Link></li>
           </ul>
        </div>

        {/* Programs */}
        <div>
          <span className="text-lg font-semibold text-white mb-4 block">Programs</span>
          <ul className="space-y-2">
            <li><Link to="/ug-programs" className="hover:text-white transition-colors duration-200 text-sm">UG Programs</Link></li>
            <li><Link to="/pg-programs" className="hover:text-white transition-colors duration-200 text-sm">PG Programs</Link></li>
            <li><Link to="/diploma-programs" className="hover:text-white transition-colors duration-200 text-sm">Diploma Programs</Link></li>
            <li><Link to="/iit-programs" className="hover:text-white transition-colors duration-200 text-sm">IIT Programs</Link></li>
          </ul>
        </div>
        
        {/* Contact Info */}
        <div>
          <span className="text-lg font-semibold text-white mb-4 block">Contact Us</span>
          <ul className="space-y-2">
            <li className="flex items-center text-sm">
              <Mail size={16} className="mr-2 text-primary" />
              <span>info@eduleaseedtech.com</span>
            </li>
            <li className="flex items-center text-sm">
              <Phone size={16} className="mr-2 text-primary" />
              <a href="https://wa.me/919495710181" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-200">
                +91 9495710181
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-500">
        <span>&copy; 2025 EduLease EdTech. All rights reserved.</span>
      </div>
    </motion.footer>
  );
};

export default Footer;
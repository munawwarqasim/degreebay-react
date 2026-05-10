import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, TrendingUp, Mic, Edit3, Code, Bot, Shield, Server, FileText, Landmark, PenTool, Lightbulb, Users, BarChart, DollarSign, Truck, HelpingHand, Stethoscope, Brain, BookOpen, Calculator, Zap, Atom, Settings, Network } from 'lucide-react';

const iconMap = {
  Journalist: Mic,
  Proofreader: Edit3,
  Editor: Edit3,
  Translator: BookOpen,
  'English Teacher': BookOpen,
  Copywriter: PenTool,
  'Grant Writer': FileText,
  'Technical Writer': FileText,
  'Business Analyst': TrendingUp,
  'Marketing Manager': BarChart,
  'Financial Analyst': DollarSign,
  'HR Manager': Users,
  'Operations Manager': Truck,
  Entrepreneur: Lightbulb,
  'Software Developer': Code,
  'IT Manager': Server,
  'Network Administrator': Server,
  'Database Administrator': Server,
  'Web Developer': Code,
  'Systems Analyst': Code,
  'Historian': Landmark,
  'Economist': TrendingUp,
  'Policy Analyst': Landmark,
  'Civil Servant': Landmark,
  'Political Consultant': Landmark,
  'Accountant': Calculator,
  'Tax Consultant': Calculator,
  'Financial Advisor': DollarSign,
  'Banker': Landmark,
  'Auditor': Calculator,
  'Application Developer': Code,
  'IoT Solutions Architect': Bot,
  'AI/ML Engineer': Bot,
  'Cybersecurity Analyst': Shield,
  'IT Support Specialist': Users,
  'Community Development Officer': HelpingHand,
  'Social Worker': HelpingHand,
  'NGO Manager': HelpingHand,
  'Corporate Social Responsibility (CSR) Manager': Landmark,
  'Counselor': Stethoscope,
  'Clinical Psychologist': Stethoscope,
  'Industrial-Organizational Psychologist': Users,
  'Researcher': Brain,
  'Data Scientist': Brain,
  'Quantitative Analyst': Calculator,
  'Actuary': Calculator,
  'Education Administrator': BookOpen,
  'Curriculum Developer': BookOpen,
  'Public Relations Specialist': Mic,
  'Content Strategist': PenTool,
  'Supply Chain Manager': Truck,
  'Logistics Coordinator': Truck,
  'Data Analyst': Brain,
  'Venture Capitalist': DollarSign,
  'Startup Founder': Lightbulb,
  'ML Engineer': Bot,
  'Business Intelligence Analyst': BarChart,
  'Robotics Engineer': Atom,
  'Automation Specialist': Settings,
  'Mechatronics Engineer': Zap,
  'Control Systems Engineer': Network,
  'EV Systems Engineer': Zap,
  'Battery Management Engineer': Zap,
  'Power Electronics Engineer': Zap,
  'Automotive R&D Specialist': Atom,
  'AI Engineer': Bot,
  'Machine Learning Scientist': Brain,
  'NLP Engineer': Mic,
  'Computer Vision Specialist': Code,
  'Blockchain Developer': Code,
  'dApp Developer': Code,
  'Big Data Engineer': Server,
  'Smart Contract Auditor': Shield,
  'Cloud Architect': Server,
  'DevOps Engineer': Code,
  'Cloud Security Specialist': Shield,
  'Data Center Engineer': Server,
  'BI Developer': BarChart,
  'Data Engineer': Server,
  'Analytics Consultant': TrendingUp,
  'Robotics Technician': Atom,
  'Automation Engineer': Settings,
  'Systems Integrator': Network,
  'R&D Engineer': Brain,
  'EV Component Designer': Atom,
  'Charging Infrastructure Specialist': Zap,
  'Automotive Systems Engineer': Settings,
  'Corporate Finance Manager': DollarSign,
  'Investment Banker': Landmark,
  'Portfolio Manager': Briefcase,
  default: Briefcase
};

const CareerCard = ({ career, index }) => {
  const Icon = iconMap[career] || iconMap.default;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      className="bg-secondary/50 rounded-lg border border-border/50 p-3 flex items-center space-x-3 hover:bg-secondary transition-colors"
    >
      <div className="bg-primary/10 p-2 rounded-full">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <p className="font-semibold text-foreground/90 text-sm">{career}</p>
    </motion.div>
  );
};

const CareerOpportunities = ({ careers }) => {
  if (!careers || careers.length === 0) {
    return null;
  }

  return (
    <div className="mt-6">
      <h3 className="text-lg font-bold text-primary mb-4 flex items-center">
        <Briefcase className="mr-3 h-5 w-5" />
        Career Prospects
      </h3>
      <div className="grid grid-cols-2 gap-3">
        {careers.map((career, index) => (
          <CareerCard key={index} career={career} index={index} />
        ))}
      </div>
    </div>
  );
};

export default CareerOpportunities;
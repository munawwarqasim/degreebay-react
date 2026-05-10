import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Shield, Lock, Eye, Server, Globe, FileText, Scale, Mail, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

const PrivacyPolicyPage = () => {
  const sections = [
    { id: 'introduction', title: '1. Introduction', icon: Shield },
    { id: 'collection', title: '2. Information We Collect', icon: FileText },
    { id: 'usage', title: '3. How We Use Your Data', icon: Eye },
    { id: 'sharing', title: '4. Data Sharing & Disclosure', icon: Globe },
    { id: 'security', title: '5. Data Security', icon: Lock },
    { id: 'cookies', title: '6. Cookies & Tracking', icon: Server },
    { id: 'rights', title: '7. Your Rights', icon: Scale },
    { id: 'retention', title: '8. Data Retention', icon: Clock },
    { id: 'contact', title: '9. Contact Us', icon: Mail },
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Helmet>
        <title>Privacy Policy - EduLease EdTech</title>
        <meta name="description" content="Comprehensive privacy policy detailing how EduLease EdTech collects, uses, and protects your personal information in compliance with global data protection standards." />
      </Helmet>

      <div className="min-h-screen bg-background pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl mb-4"
            >
              Privacy Policy
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-muted-foreground max-w-3xl mx-auto"
            >
              Your privacy is our priority. This document outlines our commitment to protecting your personal data and ensuring transparency in our operations.
            </motion.p>
            <p className="mt-4 text-sm text-muted-foreground">Last Updated: February 5, 2026</p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Table of Contents - Sticky Sidebar */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:w-1/4"
            >
              <div className="sticky top-28 space-y-2 bg-card border border-border rounded-xl p-6 shadow-sm">
                <h3 className="font-semibold text-lg mb-4 text-primary">Table of Contents</h3>
                <nav className="space-y-1">
                  {sections.map((section) => (
                    <button
                      key={section.id}
                      onClick={() => scrollToSection(section.id)}
                      className="flex items-center w-full px-3 py-2 text-sm text-muted-foreground hover:text-primary hover:bg-secondary/50 rounded-md transition-colors text-left"
                    >
                      <section.icon className="w-4 h-4 mr-3" />
                      {section.title.split('. ')[1]}
                    </button>
                  ))}
                </nav>
              </div>
            </motion.div>

            {/* Content Area */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="lg:w-3/4 space-y-8"
            >
              {/* 1. Introduction */}
              <Card id="introduction" className="scroll-mt-28">
                <CardHeader>
                  <CardTitle className="flex items-center text-2xl">
                    <Shield className="w-6 h-6 mr-3 text-primary" />
                    1. Introduction
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Welcome to EduLease EdTech ("we," "our," or "us"). We are committed to protecting the privacy and security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, use our mobile application, or engage with our educational services (collectively, the "Platform").
                  </p>
                  <p>
                    By accessing or using our Platform, you signify that you have read, understood, and agree to our collection, storage, use, and disclosure of your personal information as described in this Privacy Policy and our Terms of Service.
                  </p>
                  <p>
                    This policy applies to all visitors, users, and others who access the Service ("Users").
                  </p>
                </CardContent>
              </Card>

              {/* 2. Information We Collect */}
              <Card id="collection" className="scroll-mt-28">
                <CardHeader>
                  <CardTitle className="flex items-center text-2xl">
                    <FileText className="w-6 h-6 mr-3 text-primary" />
                    2. Information We Collect
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>We collect information that you provide directly to us, as well as information collected automatically when you use the Platform.</p>
                  
                  <h4 className="font-semibold text-foreground mt-4">A. Personal Information You Provide</h4>
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Account Information:</strong> Name, email address, password, phone number, and postal address when you register.</li>
                    <li><strong>Educational Data:</strong> Academic history, enrollment details, student ID numbers, assignments, and grades.</li>
                    <li><strong>Payment Information:</strong> Billing address and payment method details (processed securely by third-party payment processors).</li>
                    <li><strong>Verification Data:</strong> Identity documents (e.g., government ID) required for certification or degree issuance.</li>
                  </ul>

                  <h4 className="font-semibold text-foreground mt-4">B. Information Collected Automatically</h4>
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Usage Data:</strong> Pages viewed, time spent on pages, links clicked, and learning progress.</li>
                    <li><strong>Device Information:</strong> IP address, browser type, operating system, and device identifiers.</li>
                    <li><strong>Cookies and Tracking Technologies:</strong> We use cookies, beacons, and similar technologies to track activity and hold certain information.</li>
                  </ul>
                </CardContent>
              </Card>

              {/* 3. How We Use Your Data */}
              <Card id="usage" className="scroll-mt-28">
                <CardHeader>
                  <CardTitle className="flex items-center text-2xl">
                    <Eye className="w-6 h-6 mr-3 text-primary" />
                    3. How We Use Your Data
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>We use the collected information for specific purposes related to providing and improving our educational services:</p>
                  <div className="grid md:grid-cols-2 gap-4 mt-4">
                    <div className="bg-secondary/20 p-4 rounded-lg">
                      <h5 className="font-semibold text-foreground mb-2">Service Provision</h5>
                      <p className="text-sm">To provide, maintain, and improve our Platform, including processing transactions and managing student records.</p>
                    </div>
                    <div className="bg-secondary/20 p-4 rounded-lg">
                      <h5 className="font-semibold text-foreground mb-2">Personalization</h5>
                      <p className="text-sm">To personalize your learning experience and recommend content relevant to your academic goals.</p>
                    </div>
                    <div className="bg-secondary/20 p-4 rounded-lg">
                      <h5 className="font-semibold text-foreground mb-2">Communication</h5>
                      <p className="text-sm">To send administrative information, updates, security alerts, and support messages.</p>
                    </div>
                    <div className="bg-secondary/20 p-4 rounded-lg">
                      <h5 className="font-semibold text-foreground mb-2">Compliance</h5>
                      <p className="text-sm">To comply with legal obligations, including UGC regulations and academic accreditation standards.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* 4. Data Sharing & Disclosure */}
              <Card id="sharing" className="scroll-mt-28">
                <CardHeader>
                  <CardTitle className="flex items-center text-2xl">
                    <Globe className="w-6 h-6 mr-3 text-primary" />
                    4. Data Sharing & Disclosure
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>We do not sell your personal data. We share information only in the following circumstances:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Educational Partners:</strong> With partner universities (e.g., IITs, Jain University) for enrollment and degree issuance.</li>
                    <li><strong>Service Providers:</strong> With vendors who perform services on our behalf (hosting, analytics, payment processing).</li>
                    <li><strong>Legal Requirements:</strong> If required by law, subpoena, or other legal process.</li>
                    <li><strong>Business Transfers:</strong> In connection with a merger, sale of assets, or acquisition of all or a portion of our business.</li>
                  </ul>
                </CardContent>
              </Card>

              {/* 5. Data Security */}
              <Card id="security" className="scroll-mt-28">
                <CardHeader>
                  <CardTitle className="flex items-center text-2xl">
                    <Lock className="w-6 h-6 mr-3 text-primary" />
                    5. Data Security
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    We implement industry-standard security measures to protect your personal information, including encryption, firewalls, and secure socket layer (SSL) technology. However, no method of transmission over the Internet or electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your personal information, we cannot guarantee its absolute security.
                  </p>
                  <div className="bg-amber-500/10 border-l-4 border-amber-500 p-4 mt-4">
                    <p className="text-sm text-amber-500 font-medium">
                      Note: We will never ask for your password via email or phone. Please keep your login credentials confidential.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* 6. Cookies & Tracking */}
              <Card id="cookies" className="scroll-mt-28">
                <CardHeader>
                  <CardTitle className="flex items-center text-2xl">
                    <Server className="w-6 h-6 mr-3 text-primary" />
                    6. Cookies & Tracking
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    We use cookies to enhance your experience. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our Service.
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Session Cookies:</strong> To operate our Service.</li>
                    <li><strong>Preference Cookies:</strong> To remember your preferences and settings.</li>
                    <li><strong>Security Cookies:</strong> For security purposes.</li>
                  </ul>
                </CardContent>
              </Card>

              {/* 7. Your Rights */}
              <Card id="rights" className="scroll-mt-28">
                <CardHeader>
                  <CardTitle className="flex items-center text-2xl">
                    <Scale className="w-6 h-6 mr-3 text-primary" />
                    7. Your Rights
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>Depending on your location, you may have the following rights regarding your data:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>The right to access, update, or delete the information we have on you.</li>
                    <li>The right of rectification (correction of inaccurate data).</li>
                    <li>The right to object to our processing of your personal data.</li>
                    <li>The right of restriction (requesting we restrict processing).</li>
                    <li>The right to data portability (receiving a copy of your data).</li>
                    <li>The right to withdraw consent.</li>
                  </ul>
                </CardContent>
              </Card>

              {/* 8. Data Retention */}
              <Card id="retention" className="scroll-mt-28">
                <CardHeader>
                  <CardTitle className="flex items-center text-2xl">
                    <Clock className="w-6 h-6 mr-3 text-primary" />
                    8. Data Retention
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    We will retain your Personal Data only for as long as is necessary for the purposes set out in this Privacy Policy. We will retain and use your Personal Data to the extent necessary to comply with our legal obligations (for example, if we are required to retain your data to comply with applicable laws), resolve disputes, and enforce our legal agreements and policies.
                  </p>
                </CardContent>
              </Card>

              {/* 9. Contact Us */}
              <Card id="contact" className="scroll-mt-28 border-primary/50">
                <CardHeader>
                  <CardTitle className="flex items-center text-2xl">
                    <Mail className="w-6 h-6 mr-3 text-primary" />
                    9. Contact Us
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    If you have any questions about this Privacy Policy, please contact us:
                  </p>
                  <div className="mt-4 space-y-2">
                    <p className="flex items-center"><Mail className="w-4 h-4 mr-2" /> By email: privacy@eduleaseedtech.com</p>
                    <p className="flex items-center"><Globe className="w-4 h-4 mr-2" /> By visiting this page on our website: /contact</p>
                    <p className="flex items-center"><FileText className="w-4 h-4 mr-2" /> By post: EduLease EdTech Legal Dept, Kerala, India.</p>
                  </div>
                </CardContent>
              </Card>

              <div className="text-center pt-8">
                <p className="text-sm text-muted-foreground italic">
                  This privacy policy is subject to change without notice. Please review it periodically.
                </p>
              </div>

            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PrivacyPolicyPage;
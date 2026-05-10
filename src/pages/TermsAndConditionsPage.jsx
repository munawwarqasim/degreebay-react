import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { FileText, Shield, Lock, CreditCard, Award, Ban, AlertTriangle, Scale, Mail } from 'lucide-react';

const TermsAndConditionsPage = () => {
  return (
    <>
      <Helmet>
        <title>Terms and Conditions - Edulease EdTech</title>
        <meta name="description" content="Comprehensive Terms and Conditions document covering service usage, user rights, prohibited activities, and legal disclaimers." />
      </Helmet>
      
      <div className="min-h-screen bg-background pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl font-bold text-foreground mb-4">Terms and Conditions</h1>
            <p className="text-lg text-muted-foreground">
              Last Updated: January 2026. Please read these terms carefully before using our services.
            </p>
          </motion.div>

          <div className="space-y-8 text-foreground/90">
            {/* Section 1: Service Description */}
            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card border border-border rounded-xl p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <FileText className="h-6 w-6 text-blue-500" />
                <h2 className="text-2xl font-semibold">1. Service Description & Usage</h2>
              </div>
              <p className="mb-4 leading-relaxed text-muted-foreground">
                Edulease EdTech provides an online platform for educational programs, course materials, and student support services. Access to these services is granted strictly for personal, educational use. We reserve the right to modify, suspend, or discontinue any aspect of our service at any time without prior notice.
              </p>
            </motion.section>

            {/* Section 2: Account Security */}
            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card border border-border rounded-xl p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <Lock className="h-6 w-6 text-green-500" />
                <h2 className="text-2xl font-semibold">2. Account Security & Privacy</h2>
              </div>
              <p className="mb-4 leading-relaxed text-muted-foreground">
                You are responsible for safeguarding the password that you use to access the service and for any activities or actions under your password. You agree not to disclose your password to any third party. You must notify us immediately upon becoming aware of any breach of security or unauthorized use of your account.
              </p>
            </motion.section>

            {/* Section 3: Payment Processing */}
            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card border border-border rounded-xl p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <CreditCard className="h-6 w-6 text-purple-500" />
                <h2 className="text-2xl font-semibold">3. Payment Processing & Fees</h2>
              </div>
              <p className="mb-4 leading-relaxed text-muted-foreground">
                By selecting a paid service, you agree to pay Edulease EdTech the one-time and/or monthly or annual subscription fees indicated. Payments will be charged on a pre-pay basis on the day you sign up for an Upgrade and will cover the use of that service for a monthly or annual subscription period as indicated.
              </p>
            </motion.section>

            {/* Section 4: Prohibited Activities */}
            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card border border-border rounded-xl p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <Ban className="h-6 w-6 text-red-500" />
                <h2 className="text-2xl font-semibold">4. Prohibited Activities</h2>
              </div>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Sharing account credentials with non-registered users.</li>
                <li>Systematically retrieving data or content to create a collection, database, or directory without written permission.</li>
                <li>Engaging in unauthorized framing of or linking to the Services.</li>
                <li>Interfering with, disrupting, or creating an undue burden on the Services or the networks or services connected to the Services.</li>
              </ul>
            </motion.section>

            {/* Section 5: Warranty Disclaimers */}
            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card border border-border rounded-xl p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <AlertTriangle className="h-6 w-6 text-orange-500" />
                <h2 className="text-2xl font-semibold">5. Warranty Disclaimers</h2>
              </div>
              <p className="leading-relaxed text-muted-foreground">
                The service is provided on an "AS IS" and "AS AVAILABLE" basis. Edulease EdTech expressly disclaims all warranties of any kind, whether express or implied, including, but not limited to the implied warranties of merchantability, fitness for a particular purpose, and non-infringement.
              </p>
            </motion.section>

            {/* Section 6: Indemnification */}
            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card border border-border rounded-xl p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <Shield className="h-6 w-6 text-blue-600" />
                <h2 className="text-2xl font-semibold">6. Indemnification</h2>
              </div>
              <p className="leading-relaxed text-muted-foreground">
                You agree to defend, indemnify, and hold us harmless, including our subsidiaries, affiliates, and all of our respective officers, agents, partners, and employees, from and against any loss, damage, liability, claim, or demand, including reasonable attorneys’ fees and expenses, made by any third party due to or arising out of your use of the service.
              </p>
            </motion.section>

            {/* Contact Section */}
            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-secondary/50 border border-secondary rounded-xl p-8 mt-12 text-center"
            >
              <Mail className="h-8 w-8 text-primary mx-auto mb-4" />
              <h2 className="text-2xl font-semibold mb-2">Contact & Support</h2>
              <p className="text-muted-foreground mb-6">
                If you have any questions about these Terms, please contact us.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="mailto:info@eduleaseedtech.com" className="text-primary hover:underline font-medium px-4 py-2 bg-background rounded-md shadow-sm">
                  info@eduleaseedtech.com
                </a>
                <a href="tel:+919495710181" className="text-primary hover:underline font-medium px-4 py-2 bg-background rounded-md shadow-sm">
                  +91 9495710181
                </a>
              </div>
            </motion.section>
          </div>
        </div>
      </div>
    </>
  );
};

export default TermsAndConditionsPage;
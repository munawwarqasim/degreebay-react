import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { FileText, Shield, CreditCard, AlertCircle, HelpCircle, UserCheck, BookOpen, Scale } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const TermsAndConditionsPolicyPage = () => {
  const sections = [
    {
      title: "1. Introduction and Acceptance",
      icon: FileText,
      content: "Welcome to Edulease EdTech. By accessing our platform, enrolling in courses, or utilizing our services, you formally agree to comply with this Terms & Conditions Policy. This document constitutes a legally binding agreement between you (the user) and Edulease EdTech. If you do not agree to these terms, you must discontinue use of our services immediately."
    },
    {
      title: "2. User Eligibility & Registration",
      icon: UserCheck,
      content: "To use our services, you must be at least 18 years of age or have parental consent. When registering for an account, you agree to provide accurate, current, and complete information. You are solely responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account."
    },
    {
      title: "3. Program Enrollment & Access",
      icon: BookOpen,
      content: "Enrollment in our programs grants you a limited, non-exclusive, non-transferable license to access course materials for your personal, educational use. Access periods vary by program. We reserve the right to revoke access if a user violates our academic integrity policies or terms of service."
    },
    {
      title: "4. Payment Terms & Billing",
      icon: CreditCard,
      content: "All fees are quoted in Indian Rupees (INR) unless otherwise stated. Payments must be made via our authorized payment gateways. By providing payment information, you represent that you are authorized to use the payment method. We reserve the right to change our fee structure at any time, though changes will not affect active enrollments retrospectively."
    },
    {
      title: "5. Refund & Cancellation Policy",
      icon: AlertCircle,
      content: "Our refund policy is strictly adhered to. Requests for refunds must be submitted in writing within the specific window defined for each program (typically 7 days from purchase). After the specified period, or if significant course content has been accessed, fees are non-refundable. Administrative charges may apply to processed refunds."
    },
    {
      title: "6. Intellectual Property Rights",
      icon: Shield,
      content: "All content on the Edulease EdTech platform, including text, graphics, logos, videos, and course materials, is the property of Edulease EdTech or its licensors and is protected by copyright laws. You may not reproduce, distribute, display, or create derivative works from this content without explicit written permission."
    },
    {
      title: "7. Limitation of Liability",
      icon: Scale,
      content: "To the fullest extent permitted by law, Edulease EdTech shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits or data, arising from your use of or inability to use our services."
    },
    {
      title: "8. Dispute Resolution",
      icon: Scale,
      content: "Any disputes arising out of or related to these terms shall be governed by the laws of India. Both parties agree to attempt informal resolution before initiating legal proceedings. The exclusive jurisdiction for any legal action shall be the courts located in India."
    }
  ];

  return (
    <>
      <Helmet>
        <title>Terms & Conditions Policy - Edulease EdTech</title>
        <meta name="description" content="Official Terms & Conditions Policy for Edulease EdTech covering user obligations, payments, and program access." />
      </Helmet>

      <div className="min-h-screen bg-background pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl font-extrabold text-foreground mb-4">
              Terms & Conditions <span className="text-primary">Policy</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              This policy outlines the legal framework governing your relationship with Edulease EdTech. Please review it carefully.
            </p>
          </motion.div>

          <div className="grid gap-8">
            {sections.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="border-l-4 border-l-primary shadow-sm hover:shadow-md transition-shadow">
                  <CardHeader className="flex flex-row items-center gap-4 pb-2">
                    <div className="p-2 bg-primary/10 rounded-full">
                      <section.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl font-semibold">{section.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                      {section.content}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ delay: 0.8 }}
            className="mt-12 p-6 bg-secondary/30 rounded-lg text-center border border-border"
          >
            <HelpCircle className="h-8 w-8 text-primary mx-auto mb-3" />
            <h3 className="text-lg font-semibold mb-2">Have Questions?</h3>
            <p className="text-muted-foreground mb-4">
              If you require clarification on any part of this policy, our legal compliance team is here to help.
            </p>
            <a href="mailto:legal@eduleaseedtech.com" className="text-primary hover:underline font-medium">
              Contact Legal Support
            </a>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default TermsAndConditionsPolicyPage;
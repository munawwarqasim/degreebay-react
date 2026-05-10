import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';

const PoliciesPage = () => {
  return (
    <>
      <Helmet>
        <title>EdTech – Policies & Terms of Service - EduLease EdTech</title>
        <meta name="description" content="Welcome to EduLease EdTech. This document outlines all essential policies governing the use of our website, services, and programs, including Privacy Policy, Terms of Service, Cancellation & Refund Policy, and Shipping & Delivery Policy." />
      </Helmet>
      <div className="pt-32 pb-20 bg-background bg-grid-pattern">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-4">
              EdTech – Policies & <span className="text-primary">Terms of Service</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Welcome to EduLease EdTech. This document outlines all essential policies governing the use of our website, services, and programs. By accessing or using our platform, you agree to comply with the policies described below.
            </p>
          </motion.div>

          <div className="space-y-12 text-muted-foreground">
            <motion.section
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-card p-8 rounded-xl border border-border shadow-lg"
            >
              <h2 className="text-3xl font-bold text-foreground mb-4">1. Privacy Policy</h2>
              <p className="mb-4">
                EduLease EdTech is committed to safeguarding your personal information and maintaining strict confidentiality standards.
              </p>
              <p className="mb-4">
                When you visit our website, submit an inquiry, or enroll in a program, we may collect your name, phone number, email, and program details. This data is used solely to:
              </p>
              <ul className="list-disc list-inside space-y-2 mb-4">
                <li>Facilitate admissions and provide access to online programs</li>
                <li>Share service-related updates and important notifications</li>
                <li>Improve platform functionality and enhance the user experience</li>
              </ul>
              <p className="mb-4">
                Your data will never be sold or misused. It is only shared when required by law or to process secure services like payment verification. All transactions are encrypted for maximum security.
              </p>
              <p>
                By using our website, you consent to this Privacy Policy.
              </p>
            </motion.section>

            <motion.section
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-card p-8 rounded-xl border border-border shadow-lg"
            >
              <h2 className="text-3xl font-bold text-foreground mb-4">2. Terms of Service</h2>
              <p className="mb-4">
                By using the EduLease EdTech website and services, you agree to the following:
              </p>
              <ul className="list-disc list-inside space-y-2 mb-4">
                <li><strong>Online Programs Only:</strong> All programs are delivered fully online and follow partner university regulations.</li>
                <li><strong>Accurate Information:</strong> Users must provide truthful and complete information during registration.</li>
                <li><strong>Policy Updates:</strong> EduLease EdTech reserves the right to modify services, content, or policies at any time without prior notice.</li>
                <li><strong>Prohibited Actions:</strong> Fraudulent activity, misuse of the platform, or any violation of applicable law may lead to suspension or permanent termination of access.</li>
              </ul>
              <p>
                Continued use of our services constitutes full acceptance of these terms.
              </p>
            </motion.section>

            <motion.section
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-card p-8 rounded-xl border border-border shadow-lg"
            >
              <h2 className="text-3xl font-bold text-foreground mb-4">3. Cancellation & Refund Policy</h2>
              <p className="mb-4">
                EduLease EdTech maintains a strict no-refund policy to ensure operational transparency and adherence to partner university procedures:
              </p>
              <ul className="list-disc list-inside space-y-2 mb-4">
                <li><strong>Non‑Refundable Fees:</strong> All payments made for course enrollments are final and non‑refundable, as funds are immediately allocated to secure your admission and learning access.</li>
                <li><strong>Extraordinary Circumstances:</strong> Refunds are considered only in exceptional cases, solely at EduLease EdTech’s discretion.</li>
                <li><strong>University Rejection:</strong> If a partner university rejects an admission, the applicable amount will be refunded.</li>
              </ul>
              <p>
                Applicants are advised to review all program details thoroughly before making payments.
              </p>
            </motion.section>

            <motion.section
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-card p-8 rounded-xl border border-border shadow-lg"
            >
              <h2 className="text-3xl font-bold text-foreground mb-4">4. Shipping & Delivery Policy</h2>
              <p className="mb-4">
                EduLease EdTech is a fully digital platform, and all services are delivered online:
              </p>
              <ul className="list-disc list-inside space-y-2 mb-4">
                <li>Live sessions, recorded classes, and study materials are provided digitally via our Learning Management System (LMS).</li>
                <li>No physical materials are shipped to students.</li>
                <li>Access credentials are shared via registered email and WhatsApp immediately after enrollment confirmation.</li>
              </ul>
            </motion.section>
          </div>
        </div>
      </div>
    </>
  );
};

export default PoliciesPage;
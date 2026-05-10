import React from 'react';
import { Helmet } from 'react-helmet';
import Hero from '@/components/landing/Hero';
import Features from '@/components/landing/Features';
import Programs from '@/components/landing/Programs';
import WhyOnline from '@/components/landing/WhyOnline';
import LearningExperience from '@/components/landing/LearningExperience';
import UgcCompliance from '@/components/landing/UgcCompliance';
import IitPrograms from '@/components/landing/IitPrograms';
import PartnerCTA from '@/components/landing/PartnerCTA';
import SchedulingSection from '@/components/landing/SchedulingSection';
import AssociationFeeButton from '@/components/AssociationFeeButton';

const HomePage = () => {
  return (
    <>
      <Helmet>
        <title>Edulease EdTech - Your Gateway to Quality Online Education</title>
        <meta name="description" content="Explore a wide range of UGC-recognised online degree programs from top universities. Start your learning journey with Edulease EdTech today." />
      </Helmet>
      
      <Hero />
      
      {/* Prominent Association Fee Section */}
      <section className="bg-background py-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
             <div className="bg-card border border-primary/20 p-8 rounded-2xl shadow-lg inline-flex flex-col items-center gap-6 max-w-3xl w-full mx-auto">
                <div>
                  <h2 className="text-3xl font-bold text-foreground mb-2">Institutional Membership Portal</h2>
                  <p className="text-muted-foreground text-lg">Maintain your active affiliation by completing the association fee through our secure digital platform.</p>
                </div>
                <AssociationFeeButton className="w-full sm:w-auto min-w-[240px]" />
             </div>
        </div>
      </section>

      <Features />
      <Programs />
      <WhyOnline />
      <LearningExperience />
      <UgcCompliance />
      <IitPrograms />
      <SchedulingSection />
      <PartnerCTA />
    </>
  );
};

export default HomePage;
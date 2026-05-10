import React, { useLayoutEffect, useState } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';
import HomePage from '@/pages/HomePage';
import UgProgramsPage from '@/pages/UgProgramsPage';
import PgProgramsPage from '@/pages/PgProgramsPage';
import DiplomaPage from '@/pages/DiplomaPage';
import IitProgramsPage from '@/pages/IitProgramsPage';
import AboutUsPage from '@/pages/AboutUsPage';
import BrochureCTA from '@/components/landing/BrochureCTA';
import CourseRouterPage from '@/pages/CourseRouterPage';
import UgcPage from '@/pages/UgcPage';
import MbaSpecializationsPage from '@/pages/MbaSpecializationsPage';
import NotificationsPage from '@/pages/NotificationsPage';
import AdminLoginPage from '@/pages/admin/AdminLoginPage';
import CrmDashboardPage from '@/pages/admin/CrmDashboardPage';
import ProtectedRoute from '@/components/admin/ProtectedRoute';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import MediaPage from '@/pages/MediaPage';
import PoliciesPage from '@/pages/PoliciesPage';
import TermsAndConditionsPage from '@/pages/TermsAndConditionsPage';
import TermsAndConditionsPolicyPage from '@/pages/TermsAndConditionsPolicyPage';
import PrivacyPolicyPage from '@/pages/PrivacyPolicyPage';
import MbaPage from '@/pages/MbaPage';
import ProgramHubPage from '@/pages/ProgramHubPage';
import SchedulingPage from '@/pages/SchedulingPage';
import CheckoutPage from '@/pages/CheckoutPage';
import SuccessPage from '@/pages/SuccessPage';
import ShoppingCart from '@/components/ShoppingCart';
import ProductDetailPage from '@/pages/ProductDetailPage';
import { AnimatePresence, motion } from 'framer-motion';

function App() {
  const location = useLocation();
  const { session } = useAuth();
  const [isCartOpen, setIsCartOpen] = useState(false);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const isCrmRoute = location.pathname.startsWith('/crm');
  const isCheckoutRoute = location.pathname === '/checkout' || location.pathname === '/success';

  const pageVariants = {
    initial: { opacity: 0 },
    in: { opacity: 1 },
    out: { opacity: 0 },
  };

  const pageTransition = {
    type: 'tween',
    ease: 'anticipate',
    duration: 0.1,
  };

  const PageWrapper = ({ children }) => (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
    >
      {children}
    </motion.div>
  );

  return (
    <div className="dark bg-background text-foreground font-sans min-h-screen flex flex-col">
      {!isCrmRoute && <Header setIsCartOpen={setIsCartOpen} />}
      {!isCrmRoute && <ShoppingCart isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />}
      
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            {/* Core Pages */}
            <Route path="/" element={<PageWrapper><HomePage /></PageWrapper>} />
            <Route path="/about-us" element={<PageWrapper><AboutUsPage /></PageWrapper>} />
            <Route path="/programs" element={<PageWrapper><ProgramHubPage /></PageWrapper>} />
            
            {/* E-commerce & Transactional Routes */}
            <Route path="/checkout" element={<PageWrapper><CheckoutPage /></PageWrapper>} />
            <Route path="/success" element={<PageWrapper><SuccessPage /></PageWrapper>} />
            <Route path="/product/:id" element={<PageWrapper><ProductDetailPage /></PageWrapper>} />
            
            {/* Program Category Pages */}
            <Route path="/ug-programs" element={<PageWrapper><UgProgramsPage /></PageWrapper>} />
            <Route path="/pg-programs" element={<PageWrapper><PgProgramsPage /></PageWrapper>} />
            <Route path="/diploma-programs" element={<PageWrapper><DiplomaPage /></PageWrapper>} />
            <Route path="/iit-programs" element={<PageWrapper><IitProgramsPage /></PageWrapper>} />
            <Route path="/mba" element={<PageWrapper><MbaPage /></PageWrapper>} />
            <Route path="/programs/mba-specializations" element={<PageWrapper><MbaSpecializationsPage /></PageWrapper>} />
            
            {/* Dynamic Course Pages */}
            <Route path="/course/:courseId" element={<PageWrapper><CourseRouterPage /></PageWrapper>} />
            
            {/* Informational Pages */}
            <Route path="/ugc-compliance" element={<PageWrapper><UgcPage /></PageWrapper>} />
            <Route path="/media" element={<PageWrapper><MediaPage /></PageWrapper>} />
            <Route path="/notifications" element={<PageWrapper><NotificationsPage /></PageWrapper>} />
            <Route path="/policies" element={<PageWrapper><PoliciesPage /></PageWrapper>} />
            <Route path="/terms-and-conditions" element={<PageWrapper><TermsAndConditionsPage /></PageWrapper>} />
            <Route path="/terms-conditions-policy" element={<PageWrapper><TermsAndConditionsPolicyPage /></PageWrapper>} />
            <Route path="/privacy-policy" element={<PageWrapper><PrivacyPolicyPage /></PageWrapper>} />
            <Route path="/schedule-onboarding" element={<PageWrapper><SchedulingPage /></PageWrapper>} />
            
            {/* CRM & Admin Routes */}
            <Route path="/crm" element={session ? <Navigate to="/crm/dashboard" /> : <AdminLoginPage />} />
            <Route path="/crm/dashboard" element={<ProtectedRoute><CrmDashboardPage /></ProtectedRoute>} />
            <Route path="/admin/login" element={<Navigate to="/crm" />} />
            <Route path="/admin/crm" element={<Navigate to="/crm/dashboard" />} />
          </Routes>
        </AnimatePresence>
      </main>
      
      {!isCrmRoute && !isCheckoutRoute && <BrochureCTA />}
      {!isCrmRoute && <Footer />}
      <Toaster />
    </div>
  );
}

export default App;
import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { FileCheck2, GraduationCap, School, CalendarDays, Megaphone, ShieldCheck, Award } from 'lucide-react';
    import { Link } from 'react-router-dom';

    const notifications = [
      {
        id: 3,
        icon: FileCheck2,
        title: "Documents Required for Admission",
        date: "August 25, 2025",
        pinned: true,
        content: (
          <div className="space-y-6">
            <div>
              <div className="flex items-center mb-3">
                <School className="h-5 w-5 text-primary mr-3" />
                <h4 className="font-semibold text-foreground">For Undergraduate (UG) & Diploma Programs</h4>
              </div>
              <p className="text-muted-foreground mb-3">Applicants must upload clear, colored copies of the following:</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 list-inside list-disc text-sm text-muted-foreground">
                <li>SSLC / 10th Grade Certificate</li>
                <li>Plus Two / 12th Grade / Higher Secondary Certificate</li>
                <li>Aadhaar Card (or other valid government ID)</li>
                <li>Recent Passport-size Photograph</li>
                <li>Scanned Signature</li>
              </ul>
            </div>
            <div className="border-t border-border/50 my-4"></div>
            <div>
              <div className="flex items-center mb-3">
                <GraduationCap className="h-5 w-5 text-primary mr-3" />
                <h4 className="font-semibold text-foreground">For Postgraduate (PG) Programs</h4>
              </div>
              <p className="text-muted-foreground mb-3">Applicants must upload all documents listed for UG programs, plus:</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 list-inside list-disc text-sm text-muted-foreground">
                <li>Final Degree Certificate</li>
                <li>Consolidated or Semester-wise Degree Marksheets</li>
              </ul>
            </div>
          </div>
        ),
      },
      {
        id: 1,
        icon: Megaphone,
        title: "Admissions Open for September 2025 Intake!",
        date: "August 24, 2025",
        content: (
          <>
            <p className="text-muted-foreground mb-4">We are excited to announce that admissions for the September 2025 academic session are now open. Explore our wide range of UGC-approved UG, PG, and Diploma programs designed for online learners.</p>
            <p className="text-muted-foreground mb-4">The deadline for applications is September 30, 2025. Don't miss this opportunity to advance your career.</p>
            <Link to="/ug-programs" className="font-semibold text-primary hover:underline">Explore All Programs &rarr;</Link>
          </>
        ),
      },
      {
        id: 8,
        icon: Award,
        title: "UGC Approves Two Simultaneous Degrees",
        date: "August 20, 2025",
        content: (
          <>
            <p className="text-muted-foreground mb-4">In a landmark decision aligned with the National Education Policy (NEP) 2020, the UGC now permits students to pursue two full-time academic programs simultaneously. This can be a combination of physical, online, or distance learning modes from UGC-recognized institutions.</p>
            <p className="text-muted-foreground">This progressive step allows students to acquire diverse skills and knowledge, significantly enhancing their academic profile and career opportunities. EduLease EdTech is proud to offer a variety of compliant online programs to help you take full advantage of this new policy.</p>
             <Link to="/policies" className="font-semibold text-primary hover:underline">Read Our Academic Policies &rarr;</Link>
          </>
        ),
      },
      {
        id: 6,
        icon: ShieldCheck,
        title: "UGC Public Notice: Equivalence of Online & Regular Degrees",
        date: "August 15, 2025",
        content: (
          <>
            <p className="text-muted-foreground mb-4">The University Grants Commission (UGC) has affirmed that degrees obtained through Online and Distance Learning (ODL) from recognized Higher Education Institutions (HEIs) are treated as equivalent to degrees from conventional universities. This ensures your online degree holds the same value and recognition for employment, higher education, and all other purposes.</p>
            <p className="text-muted-foreground mb-4">EduLease EdTech only partners with UGC-entitled universities to provide fully compliant and recognized online programs.</p>
            <Link to="/ugc-compliance" className="font-semibold text-primary hover:underline">View UGC Compliance Details &rarr;</Link>
          </>
        ),
      },
      {
        id: 2,
        icon: CalendarDays,
        title: "Examination Schedule: December 2025 Term-End Exams",
        date: "August 10, 2025",
        content: (
          <p className="text-muted-foreground">The final schedule for the December 2025 Term-End Examinations has been published. Students are requested to visit the student portal to view their personalized exam timetable and download their hall tickets. Please report any discrepancies to the support team by August 30, 2025.</p>
        ),
      },
    ];

    const NotificationCard = ({ notification, index }) => {
      const Icon = notification.icon;
      return (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className={`bg-card p-6 sm:p-8 rounded-2xl border ${notification.pinned ? 'border-primary/50 shadow-primary/10' : 'border-border'} shadow-lg`}
        >
          <div className="flex items-start space-x-4 mb-4">
            <div className={`flex-shrink-0 ${notification.pinned ? 'bg-primary/20' : 'bg-primary/10'} p-3 rounded-full`}>
              <Icon className="h-7 w-7 text-primary" />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-foreground">{notification.title}</h2>
              {notification.date && <p className="text-sm text-muted-foreground mt-1">{notification.date}</p>}
            </div>
          </div>
          <div className="prose prose-sm max-w-none text-muted-foreground">
            {notification.content}
          </div>
        </motion.div>
      );
    };

    const NotificationsPage = () => {
      return (
        <>
          <Helmet>
            <title>Notifications - Edulease EdTech</title>
            <meta name="description" content="Stay updated with the latest notifications, announcements, and admission requirements from Edulease EdTech." />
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
                  Latest <span className="text-primary">Notifications</span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                  Stay informed with important updates, authentic articles, and admission guidance.
                </p>
              </motion.div>

              <div className="space-y-8">
                {notifications.map((notification, index) => (
                  <NotificationCard key={notification.id} notification={notification} index={index} />
                ))}
              </div>
            </div>
          </div>
        </>
      );
    };

    export default NotificationsPage;
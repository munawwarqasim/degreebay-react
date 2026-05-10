export const mcomCourses = {
   'mcom': {
    title: 'Master of Commerce (M.Com)',
    category: 'Postgraduate Program',
    description: "Enhance your expertise in commerce, accounting, and business practices.",
    about: "An advanced program for mastering commerce, accounting, and financial practices, designed for professionals seeking leadership roles in finance, academia, or research. It provides deep insights into the financial workings of the business world.",
    eligibility: 'Bachelor\'s Degree',
    duration: '2 Years',
    examFormat: 'Online MCQ',
    totalCredits: 'N/A',
    image: 'https://images.unsplash.com/photo-1614028674026-a0a26c4bf32d?q=80&w=2070&auto=format&fit=crop',
    objectives: [
      "Develop expertise in advanced financial reporting and analysis.",
      "Master strategic cost management and budgeting techniques.",
      "Enhance research skills for complex business and financial analysis.",
      "Prepare for senior roles in finance, accounting, and corporate governance."
    ],
    semesters: [
      { name: "Semester 1", subjects: [ { title: "Advanced Business Economics – I", credits: 4 }, { title: "Advanced Management Accounting – I", credits: 4 }, { title: "Business Environment", credits: 4 }, { title: "Management Theory & Practice", credits: 4 } ] },
      { name: "Semester 2", subjects: [ { title: "Advanced Business Economics – II", credits: 4 }, { title: "Advanced Management Accounting – II", credits: 4 }, { title: "Organizational Behaviour", credits: 4 }, { title: "Statistics for Business Decisions – I", credits: 6 } ] },
      { name: "Semester 3", subjects: [ { title: "Statistics for Business Decisions – II", credits: 6 }, { title: "Financial Management", credits: 6 }, { title: "Marketing Management", credits: 6 }, { title: "Human Resource Management", credits: 6 } ] },
      { name: "Semester 4", subjects: [ { title: "Financial Accounting and Audit", credits: 6 }, { title: "Cost Accounting and Audit", credits: 6 }, { title: "Banking & Financial Institutions", credits: 4 }, { title: "Financial Markets and Services", credits: 6 } ] }
    ],
    careerOpportunities: [
        'Accountant', 'Financial Analyst', 'Auditor', 'Banker', 'Tax Consultant', 'Economist'
    ]
  },
  'mcom-e-commerce': {
    title: 'M.Com E-Commerce',
    category: 'Postgraduate Program',
    description: 'A specialized M.Com program focusing on the strategies, technologies, and legal aspects of electronic commerce.',
    about: 'This program is designed to equip students with the knowledge and skills required to excel in the rapidly growing e-commerce industry. It covers everything from digital marketing and e-CRM to network infrastructure and mobile commerce.',
    eligibility: 'Bachelor\'s Degree',
    duration: '2 Years',
    examFormat: 'Online',
    fees: 'First Year: ₹22,150 | Total: ₹44,090',
    image: 'https://images.unsplash.com/photo-1561736778-92e52a77699c?q=80&w=2070&auto=format&fit=crop',
    objectives: [
      'Understand the fundamentals of e-commerce and digital business management.',
      'Gain expertise in social media marketing, e-CRM, and business analytics.',
      'Learn about the legal and security challenges in the e-commerce landscape.',
      'Develop skills in managing network infrastructure and payment systems for online businesses.'
    ],
    semesters: [
      { name: 'Semester I', subjects: [ { code: 'MCEC101', title: 'Business and Professional Skills' }, { code: 'MCEC102', title: 'Managerial Economics' }, { code: 'MCEC103', title: 'E-Commerce' }, { code: 'MCEC104', title: 'Marketing Management' }, { code: 'MCEC105', title: 'Financial Accounting and ERP' } ] },
      { name: 'Semester II', subjects: [ { code: 'MCEC201', title: 'Business Environment' }, { code: 'MCEC202', title: 'Risk Management in e-Business' }, { code: 'MCEC203', title: 'Services Marketing and e-CRM' }, { code: 'MCEC204', title: 'Business Analytics' }, { code: 'MCEC205', title: 'Digital Business Management' } ] },
      { name: 'Semester III', subjects: [ { code: 'MCEC301', title: 'E-Commerce Applications and Securities' }, { code: 'MCEC302', title: 'Network Infrastructure and Payment System' }, { code: 'MCEC303', title: 'Legal Security and Challenges in E-Commerce' }, { code: 'MCEC304', title: 'Social Media and Digital Marketing' }, { code: 'MCEC305', title: 'Mobile Commerce Technology' } ] },
      { name: 'Semester IV', subjects: [ { code: 'MCEC401', title: 'Strategic Management' }, { code: 'MCEC402', title: 'Business Intelligence' }, { code: 'MCEC403', title: 'Digital Media Laws and Security Laws' }, { code: 'MCEC404', title: 'Project Work' }, { code: 'MCEC405', title: 'Seminar and Viva Voce' } ] }
    ],
    careerOpportunities: [ 'E-commerce Manager', 'Digital Marketing Specialist', 'Business Analyst', 'Product Manager', 'Supply Chain Manager for E-commerce' ]
  }
};
export const mbaCourses = {
  'mba': {
    title: 'MBA',
    category: 'Postgraduate Program',
    description: 'A comprehensive MBA program that integrates academic learning with professional management skills.',
    about: 'The MBA program is designed for ambitious professionals seeking to accelerate their careers. It provides a strong foundation in core business principles, allowing you to apply classroom knowledge in real-world settings and build a professional network.',
    eligibility: 'Bachelor\'s Degree',
    duration: '2 Years',
    examFormat: 'Online',
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop',
    objectives: [
      "Develop a strong foundation in core business areas like finance, marketing, and operations.",
      "Gain practical, hands-on experience through case studies and projects.",
      "Enhance leadership, communication, and strategic thinking skills.",
      "Build a professional network and accelerate career growth."
    ],
    semesters: [
      { name: "General Semesters", subjects: [ { title: "Core business curriculum covering finance, marketing, HR, and operations." }, { title: "Specialized electives available in later semesters." }, { title: "Project work integrated into the program." } ] }
    ],
    careerOpportunities: [
        'Marketing Manager', 'Financial Analyst', 'HR Manager', 'Operations Manager', 'Business Analyst', 'Entrepreneur'
    ]
  },
  'mba-logistics': {
    title: 'MBA - Logistics & Supply Chain Management',
    category: 'Postgraduate Program',
    description: 'Master the flow of goods and services from origin to consumption in a globalized world.',
    about: 'This specialization prepares you to manage complex supply chains, optimize logistics, and implement strategies for efficient procurement, storage, and transportation. Ideal for careers in operations, logistics, and global trade.',
    eligibility: 'Bachelor\'s Degree',
    duration: '2 Years',
    examFormat: 'Online',
    image: 'https://images.unsplash.com/photo-1577412643223-1c21c7b65c28?q=80&w=2070&auto=format&fit=crop',
    semesters: [
      { name: "Semester 1", subjects: [ { code: "MBALSCM101", title: "Business and Professional Skills" }, { code: "MBALSCM102", title: "Business Environment" }, { code: "MBALSCM103", title: "Goods and Services Marketing" }, { code: "MBALSCM104", title: "Fundamentals of Logistics and Supply Management" }, { code: "MBALSCM105", title: "Financial Accounting" } ] },
      { name: "Semester 2", subjects: [ { code: "MBALSCM201", title: "Human Resource Management" }, { code: "MBALSCM202", title: "Financial Management" }, { code: "MBALSCM203", title: "Managerial Economics" }, { code: "MBALSCM204", title: "Procurement, Storage and Warehouse Management" }, { code: "MBALSCM205", title: "Digital Business Management" } ] },
      { name: "Semester 3", subjects: [ { code: "MBALSCM301", title: "Operations and Green supply chain Management" }, { code: "MBALSCM302", title: "International logistics and Management" }, { code: "MBALSCM303", title: "Integrated Marketing Communication" }, { code: "MBALSCM304", title: "Logistics in Port and Airport Management" }, { code: "MBALSCM305", title: "Business Intelligence and Analytics" } ] },
      { name: "Semester 4", subjects: [ { code: "MBALSCM401", title: "Supply Chain Risk Modeling and Management" }, { code: "MBALSCM402", title: "Business Ethics and Corporate Governance" }, { code: "MBALSCM403", title: "IT applications for Supply Chain Management" }, { code: "MBALSCM404", title: "Project Work" }, { code: "MBALSCM405", title: "Seminar and Viva Voce" } ] }
    ],
    careerOpportunities: [
      'Supply Chain Manager', 'Logistics Coordinator', 'Operations Manager', 'Procurement Manager', 'Warehouse Manager', 'Freight Forwarder'
    ]
  },
  'mba-marketing': {
    title: 'MBA - Marketing Management',
    category: 'Postgraduate Program',
    description: 'Become an expert in creating, communicating, and delivering value to customers in the digital age.',
    about: 'This specialization focuses on modern marketing strategies, including digital marketing, e-CRM, market research, and consumer behavior. You will learn to build brands, drive growth, and lead effective marketing campaigns.',
    eligibility: 'Bachelor\'s Degree',
    duration: '2 Years',
    examFormat: 'Online',
    image: 'https://images.unsplash.com/photo-1557862921-37829c790f19?q=80&w=2071&auto=format&fit=crop',
    semesters: [
      { name: "Semester 1", subjects: [ { code: "MBADM101", title: "Business and Professional Skills" }, { code: "MBADM102", title: "Business Environment" }, { code: "MBADM103", title: "Managerial Economics" }, { code: "MBADM104", title: "Marketing and e-CRM" }, { code: "MBADM105", title: "Financial and Investment Analysis" } ] },
      { name: "Semester 2", subjects: [ { code: "MBADM201", title: "E- Banking and Financial Services" }, { code: "MBADM202", title: "Design and Communications" }, { code: "MBADM203", title: "Marketing Information System" }, { code: "MBADM204", title: "Business Management" }, { code: "MBADM205", title: "Market Research and Analytics" } ] },
      { name: "Semester 3", subjects: [ { code: "MBADM301", title: "Strategic Management" }, { code: "MBADM302", title: "Data Analytics" }, { code: "MBADM303", title: "Consumer Behavior" }, { code: "MBADM304", title: "Web Development and Design Tools" }, { code: "MBADM305", title: "Lead Generation and e-Marketing" } ] },
      { name: "Semester 4", subjects: [ { code: "MBADM401", title: "Entrepreneurship in Age" }, { code: "MBADM402", title: "Business Ethics and Corporate Governance" }, { code: "MBADM403", title: "Media Laws and Compliance" }, { code: "MBADM404", title: "Project Work" }, { code: "MBADM405", title: "Seminar and Viva Voce" } ] }
    ],
    careerOpportunities: [
      'Marketing Manager', 'Brand Manager', 'Digital Marketing Specialist', 'Market Research Analyst', 'Sales Manager', 'Public Relations Specialist'
    ]
  },
  'mba-finance': {
    title: 'MBA - Financial Management',
    category: 'Postgraduate Program',
    description: 'Gain expertise in financial analysis, investment strategies, and corporate finance.',
    about: 'This specialization provides a deep understanding of financial markets, business valuation, portfolio management, and risk management. It prepares you for leadership roles in banking, investment firms, and corporate finance departments.',
    eligibility: 'Bachelor\'s Degree',
    duration: '2 Years',
    examFormat: 'Online',
    image: 'https://images.unsplash.com/photo-1664447993834-6bf3c2d44747?q=80&w=2070&auto=format&fit=crop',
    semesters: [
      { name: "Semester 1", subjects: [ { code: "MBAEF101", title: "Business and Professional Skills" }, { code: "MBAEF102", title: "Business Environment" }, { code: "MBAEF103", title: "Managerial Economics" }, { code: "MBAEF104", title: "Business Research Methods and Analytics" }, { code: "MBAEF105", title: "Financial Accounting" } ] },
      { name: "Semester 2", subjects: [ { code: "MBAEF201", title: "Business Valuation and Investment Analysis" }, { code: "MBAEF202", title: "E-Commerce Technology and Management" }, { code: "MBAEF203", title: "Financial Institutions and Markets" }, { code: "MBAEF204", title: "Behavioral Finance" }, { code: "MBAEF205", title: "Digital Business Management" } ] },
      { name: "Semester 3", subjects: [ { code: "MBAEF301", title: "Strategic Cost Management", credits: 3 }, { code: "MBAEF302", title: "International Financial Management" }, { code: "MBAEF303", title: "Security Analysis and Portfolio Management" }, { code: "MBAEF304", title: "Working Capital Management" }, { code: "MBAEF305", title: "Financial Engineering" } ] },
      { name: "Semester 4", subjects: [ { code: "MBAEF401", title: "Entrepreneurship in Digital Environment" }, { code: "MBAEF402", title: "Business Ethics and Corporate Governance" }, { code: "MBAEF403", title: "Futures, Options and Risk Management" }, { code: "MBAEF404", title: "Project Work" }, { code: "MBAEF405", title: "Global e-Business" }, { code: "MBAEF406", title: "Seminar and Viva Voce" } ] }
    ],
    careerOpportunities: [
      'Financial Analyst', 'Investment Banker', 'Portfolio Manager', 'Corporate Finance Manager', 'Financial Advisor', 'Risk Manager'
    ]
  },
  'mba-entrepreneurship': {
    title: 'MBA - Entrepreneurship',
    category: 'Postgraduate Program',
    description: 'Cultivate the skills to launch, manage, and scale a successful business venture.',
    about: 'This specialization is designed for aspiring entrepreneurs and innovators. It covers everything from developing an entrepreneurial mindset and securing funding to managing growth and navigating the startup ecosystem.',
    eligibility: 'Bachelor\'s Degree',
    duration: '2 Years',
    examFormat: 'Online',
    image: 'https://images.unsplash.com/photo-1563986768711-b3Bde3dc821e?q=80&w=2068&auto=format&fit=crop',
    semesters: [
      { name: "Semester 1", subjects: [ { code: "MBAES101", title: "Business and Professional Skills" }, { code: "MBAES102", title: "Business Environment" }, { code: "MBAES103", title: "E-Banking" }, { code: "MBAES104", title: "Entrepreneurial Mindset and Leadership" }, { code: "MBAES105", title: "Accounting for Managers" } ] },
      { name: "Semester 2", subjects: [ { code: "MBAES201", title: "Entrepreneurial Finance" }, { code: "MBAES202", title: "Trends in Entrepreneurship" }, { code: "MBAES203", title: "Creativity & Change in Organizations" }, { code: "MBAES204", "title": "New Business Management" }, { code: "MBAES205", title: "Intrapreneurship" } ] },
      { name: "Semester 3", subjects: [ { code: "MBAES301", title: "Global Strategic Management" }, { code: "MBAES302", title: "Startups and Venture Capital" }, { code: "MBAES303", title: "Design Thinking and Innovation" }, { code: "MBAES304", title: "Enterprise Resource Planning" }, { code: "MBAES305", title: "Emerging Business Technologies" } ] },
      { name: "Semester 4", subjects: [ { code: "MBAES401", title: "Business Ethics and IPR" }, { code: "MBAES402", title: "Enterprise Growth and Succession" }, { code: "MBAES403", title: "Social Entrepreneurship" }, { code: "MBAES404", title: "Project Work" }, { code: "MBAES405", title: "Seminar and Viva Voce" } ] }
    ],
    careerOpportunities: [
      'Startup Founder', 'Venture Capitalist', 'Business Development Manager', 'Product Manager', 'Innovation Consultant', 'Social Entrepreneur'
    ]
  },
  'mba-bigdata': {
    title: 'MBA - Big Data Analytics',
    category: 'Postgraduate Program',
    description: 'Leverage the power of data to drive strategic business decisions and gain a competitive edge.',
    about: 'This specialization bridges the gap between data science and business strategy. You will learn machine learning, data mining, and AI principles to analyze large datasets and extract actionable insights for business growth.',
    eligibility: 'Bachelor\'s Degree',
    duration: '2 Years',
    examFormat: 'Online',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop',
    semesters: [
      { name: "Semester 1", subjects: [ { code: "MBA-DA101", title: "Business and Professional Skills" }, { code: "MBA-DA102", title: "Business Environment and Legal Compliance" }, { code: "MBA-DA103", title: "Managerial Economics" }, { code: "MBA-DA104", title: "Data Science and Business Analysis" }, { code: "MBA-DA105", title: "Financial Accounting" } ] },
      { name: "Semester 2", subjects: [ { code: "MBA-DA201", title: "Financial Management" }, { code: "MBA-DA202", title: "Human Resource Management" }, { code: "MBA-DA203", title: "Big Data Analytics in Business" }, { code: "MBA-DA204", title: "Decision Science" }, { code: "MBA-DA205", title: "Software Project Management" } ] },
      { name: "Semester 3", subjects: [ { code: "MBA-DA301", title: "Strategic Management", credits: 3 }, { code: "MBA-DA302", title: "Machine Learning" }, { code: "MBA-DA303", title: "Applied Marketing Analytics" }, { code: "MBA-DA304", title: "Principles of Artificial Intelligence" }, { code: "MBA-DA305", title: "Data Warehousing and Mining" } ] },
      { name: "Semester 4", subjects: [ { code: "MBA-DA401", title: "Econometrics for Business Decisions" }, { code: "MBA-DA402", title: "Entrepreneurship in Digital Environment" }, { code: "MBA-DA403", "title": "Social Media Analytics" }, { code: "MBA-DA404", title: "Project Work" }, { code: "BCEA405", title: "Seminar and Viva Voce" } ] }
    ],
    careerOpportunities: [
      'Data Scientist', 'Business Analyst', 'Data Analyst', 'Machine Learning Engineer', 'Business Intelligence Developer', 'Marketing Analyst'
    ]
  }
};
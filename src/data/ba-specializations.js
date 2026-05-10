import { Landmark, BookOpen, UserCheck, TrendingUp, Scale, Users, Mic, Edit3, FileText, PenTool } from "lucide-react";

export const baSpecializationCourses = {
  'ba-hons-economics': {
    title: 'BA (Hons.) Economics',
    shortName: 'Economics',
    category: 'Undergraduate Program',
    icon: TrendingUp,
    description: 'Analyze market trends, economic policies, and financial systems to build a career in finance, consulting, or public policy.',
    about: "This program provides a rigorous understanding of economic theories, quantitative analysis, and policy-making. Students will explore micro and macroeconomics, econometrics, and development economics, preparing them for analytical and strategic roles in various sectors.",
    eligibility: '10+2 with minimum 50% marks',
    duration: '3 Years (6 Semesters)',
    examFormat: 'Online',
    image: 'https://images.unsplash.com/photo-1579621970795-87f55d90d286?q=80&w=2070&auto=format&fit=crop',
    objectives: [
      "Develop a strong foundation in economic theories and their applications.",
      "Master quantitative and analytical skills for data-driven decision-making.",
      "Analyze the impact of economic policies on society and businesses.",
      "Prepare for careers in banking, finance, economic research, and policy analysis."
    ],
    semesters: [
      { name: "Semester 1", subjects: [{ title: "Introductory Microeconomics" }, { title: "Mathematical Methods for Economics - I" }] },
      { name: "Semester 2", subjects: [{ title: "Introductory Macroeconomics" }, { title: "Mathematical Methods for Economics - II" }] },
      { name: "Semester 3", subjects: [{ title: "Intermediate Microeconomics - I" }, { title: "Intermediate Macroeconomics - I" }, { title: "Statistical Methods for Economics" }] },
      { name: "Semester 4", subjects: [{ title: "Intermediate Microeconomics - II" }, { title: "Intermediate Macroeconomics - II" }, { title: "Introductory Econometrics" }] },
      { name: "Semester 5", subjects: [{ title: "Indian Economy - I" }, { title: "Development Economics - I" }] },
      { name: "Semester 6", subjects: [{ title: "Indian Economy - II" }, { title: "Development Economics - II" }] }
    ],
    careerOpportunities: [ 'Economist', 'Financial Analyst', 'Data Analyst', 'Policy Analyst', 'Investment Banker' ]
  },
  'ba-hons-english': {
    title: 'BA (Hons.) English',
    shortName: 'English',
    category: 'Undergraduate Program',
    icon: BookOpen,
    description: 'Explore classic and contemporary literature, enhance critical thinking, and build a career in writing, media, or academia.',
    about: "This program delves into the rich world of literature, critical theory, and linguistics. Students will analyze diverse texts, from Shakespeare to modern global voices, honing their analytical, writing, and communication skills for careers in publishing, journalism, content creation, and education.",
    eligibility: '10+2 with minimum 50% marks',
    duration: '3 Years (6 Semesters)',
    examFormat: 'Online',
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=1973&auto=format&fit=crop',
    objectives: [
      "Develop advanced critical reading and literary analysis skills.",
      "Enhance writing proficiency across various genres and styles.",
      "Explore diverse literary traditions and cultural contexts.",
      "Prepare for careers in media, content development, teaching, and publishing."
    ],
    semesters: [
      { name: "Semester 1", subjects: [{ title: "Indian Classical Literature" }, { title: "European Classical Literature" }] },
      { name: "Semester 2", subjects: [{ title: "Indian Writing in English" }, { title: "British Poetry and Drama: 14th-17th Centuries" }] },
      { name: "Semester 3", subjects: [{ title: "American Literature" }, { title: "Popular Literature" }, { title: "British Poetry and Drama: 17th-18th Centuries" }] },
      { name: "Semester 4", subjects: [{ title: "British Literature: 18th Century" }, { title: "British Romantic Literature" }, { title: "British Literature: 19th Century" }] },
      { name: "Semester 5", subjects: [{ title: "Women’s Writing" }, { title: "British Literature: The Early 20th Century" }] },
      { name: "Semester 6", subjects: [{ title: "Modern European Drama" }, { title: "Postcolonial Literatures" }] }
    ],
    careerOpportunities: [ 'Journalist', 'Editor', 'Copywriter', 'Content Strategist', 'Technical Writer', 'Public Relations Specialist' ]
  },
  'ba-hons-history': {
    title: 'BA (Hons.) History',
    shortName: 'History',
    category: 'Undergraduate Program',
    icon: Landmark,
    description: 'Uncover the past to understand the present. Prepare for a career in research, civil services, archaeology, or museology.',
    about: "This program offers an in-depth exploration of historical events, societies, and civilizations across the globe. Students will develop critical research and analytical skills, learning to interpret historical sources and construct compelling narratives about the past.",
    eligibility: '10+2 with minimum 50% marks',
    duration: '3 Years (6 Semesters)',
    examFormat: 'Online',
    image: 'https://images.unsplash.com/photo-1582073425319-5413398c83a9?q=80&w=1964&auto=format&fit=crop',
    objectives: [
      "Gain a deep understanding of major historical events and transformations.",
      "Develop skills in historical research, analysis, and interpretation.",
      "Analyze primary and secondary sources to construct historical arguments.",
      "Prepare for careers in academia, archives, journalism, and public policy."
    ],
    semesters: [
      { name: "Semester 1", subjects: [{ title: "History of India - I" }, { title: "Social Formations and Cultural Patterns of the Ancient World" }] },
      { name: "Semester 2", subjects: [{ title: "History of India - II" }, { title: "Social Formations and Cultural Patterns of the Medieval World" }] },
      { name: "Semester 3", subjects: [{ title: "History of India - III (c. 750-1206)" }, { title: "Rise of the Modern West - I" }] },
      { name: "Semester 4", subjects: [{ title: "History of India - IV (c. 1206-1526)" }, { title: "Rise of the Modern West - II" }] },
      { name: "Semester 5", subjects: [{ title: "History of India - V (c. 1526-1750)" }, { title: "History of Modern Europe - I (c. 1780-1939)" }] },
      { name: "Semester 6", subjects: [{ title: "History of India - VI (c. 1750-1857)" }, { title: "History of Modern Europe - II (c. 1780-1939)" }] }
    ],
    careerOpportunities: [ 'Historian', 'Archaeologist', 'Archivist', 'Civil Servant', 'Journalist', 'Museum Curator' ]
  },
  'ba-hons-political-science': {
    title: 'BA (Hons.) Political Science',
    shortName: 'Political Science',
    category: 'Undergraduate Program',
    icon: Scale,
    description: 'Study political systems, international relations, and public policy to build a career in governance, law, or diplomacy.',
    about: "This program provides a comprehensive understanding of political theory, comparative politics, public administration, and international relations. Students will critically analyze political phenomena and develop skills for careers in government, advocacy, and international organizations.",
    eligibility: '10+2 with minimum 50% marks',
    duration: '3 Years (6 Semesters)',
    examFormat: 'Online',
    image: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=2070&auto=format&fit=crop',
    objectives: [
      "Understand key concepts, theories, and debates in political science.",
      "Analyze the functioning of political systems and international relations.",
      "Evaluate public policies and their societal impact.",
      "Prepare for careers in civil services, law, journalism, and policy analysis."
    ],
    semesters: [
      { name: "Semester 1", subjects: [{ title: "Understanding Political Theory" }, { title: "Constitutional Government and Democracy in India" }] },
      { name: "Semester 2", subjects: [{ title: "Political Theory-Concepts and Debates" }, { title: "Political Process in India" }] },
      { name: "Semester 3", subjects: [{ title: "Introduction to Comparative Government and Politics" }, { title: "Perspectives on Public Administration" }] },
      { name: "Semester 4", subjects: [{ title: "Perspectives on International Relations and World History" }, { title: "Political Processes and Institutions in Comparative Perspective" }] },
      { name: "Semester 5", subjects: [{ title: "Classical Political Philosophy" }, { title: "Modern Indian Political Thought" }] },
      { name: "Semester 6", subjects: [{ title: "Modern Political Philosophy" }, { title: "Indian Foreign Policy in a Globalizing World" }] }
    ],
    careerOpportunities: [ 'Policy Analyst', 'Political Consultant', 'Civil Servant', 'Legislative Assistant', 'Journalist', 'Social Worker' ]
  },
  'ba-hons-psychology': {
    title: 'BA (Hons.) Psychology',
    shortName: 'Psychology',
    category: 'Undergraduate Program',
    icon: UserCheck,
    description: 'Explore the science of the mind and behavior. Prepare for a career in counseling, HR, social work, or clinical research.',
    about: "This program covers the fundamental principles of psychology, including cognitive processes, social behavior, development, and psychopathology. Students will gain a scientific understanding of the human mind and develop skills for careers in mental health, human resources, and research.",
    eligibility: '10+2 with minimum 50% marks',
    duration: '3 Years (6 Semesters)',
    examFormat: 'Online',
    image: 'https://images.unsplash.com/photo-1594125674939-57e7932362b3?q=80&w=2070&auto=format&fit=crop',
    objectives: [
      "Gain a comprehensive introduction to the core domains of psychology.",
      "Understand the scientific methods used in psychological research.",
      "Apply psychological principles to real-world situations and problems.",
      "Prepare for further studies or careers in counseling, HR, and social services."
    ],
    semesters: [
      { name: "Semester 1", subjects: [{ title: "Introduction to Psychology" }, { title: "Biopsychology" }] },
      { name: "Semester 2", subjects: [{ title: "Psychology of Individual Differences" }, { title: "Social Psychology" }] },
      { name: "Semester 3", subjects: [{ title: "Development of Psychological Thought" }, { title: "Psychological Research" }, { title: "Developmental Psychology" }] },
      { name: "Semester 4", subjects: [{ title: "Statistical Methods for Psychological Research" }, { title: "Applied Social Psychology" }] },
      { name: "Semester 5", subjects: [{ title: "Understanding Psychological Disorders" }, { title: "Organizational Behavior" }] },
      { name: "Semester 6", subjects: [{ title: "Counseling Psychology" }, { title: "Health Psychology" }] }
    ],
    careerOpportunities: [ 'Counselor', 'HR Manager', 'Researcher', 'Social Worker', 'Market Research Analyst', 'Clinical Psychologist' ]
  },
  'ba-hons-sociology': {
    title: 'BA (Hons.) Sociology',
    shortName: 'Sociology',
    category: 'Undergraduate Program',
    icon: Users,
    description: 'Examine social structures, cultural patterns, and societal challenges to build a career in social work, public policy, or HR.',
    about: "This program explores the dynamics of social life, institutions, and cultural practices. Students will learn to analyze social inequality, cultural change, and global social trends, preparing for careers in social research, community development, and public policy.",
    eligibility: '10+2 with minimum 50% marks',
    duration: '3 Years (6 Semesters)',
    examFormat: 'Online',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop',
    objectives: [
      "Develop a sociological perspective to understand social structures and issues.",
      "Analyze the interplay of culture, power, and inequality in society.",
      "Learn qualitative and quantitative research methods in sociology.",
      "Prepare for careers in social work, policy analysis, and community development."
    ],
    semesters: [
      { name: "Semester 1", subjects: [{ title: "Introduction to Sociology - I" }, { title: "Sociology of India - I" }] },
      { name: "Semester 2", subjects: [{ title: "Introduction to Sociology - II" }, { title: "Sociology of India - II" }] },
      { name: "Semester 3", subjects: [{ title: "Political Sociology" }, { title: "Sociology of Religion" }, { title: "Sociology of Gender" }] },
      { name: "Semester 4", subjects: [{ title: "Economic Sociology" }, { title: "Sociology of Kinship" }, { title: "Social Stratification" }] },
      { name: "Semester 5", subjects: [{ title: "Sociological Thinkers - I" }, { title: "Research Methods - I" }] },
      { name: "Semester 6", subjects: [{ title: "Sociological Thinkers - II" }, { title: "Research Methods - II" }] }
    ],
    careerOpportunities: [ 'Social Worker', 'Policy Analyst', 'HR Manager', 'Community Development Officer', 'Market Research Analyst', 'Journalist' ]
  }
};
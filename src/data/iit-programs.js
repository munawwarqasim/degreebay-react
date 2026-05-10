const executiveMTechPrograms = [
  {
    id: "emtech-ds",
    shortName: "Data Science & Data Analytics",
    category: "Executive MTech",
    title: "Executive MTech in Data Science & Data Analytics",
    format: "Fully online, project-first delivery with optional short campus immersion.",
    eligibility: "B.Tech/BE/M.Tech/MSc/MCA/MS (min. 4 semesters) + minimum 2 years relevant experience (last 5 years). Minimum 55% (50% for reserved categories).",
    duration: "2 years (4 semesters)",
    examPattern: "No entrance exam required. Semester assessments + capstone project; offline thesis route for regular MTech equivalency (selection exam + interview).",
    fee: "Total Fee: ₹3,70,000 (excluding optional campus/immersion fees)",
    features: "Hands-on projects, big data & ML modules, recorded & live classes, LMS, doubt support, career acceleration.",
    careerProspects: ["Data Scientist", "Data Analyst", "ML Engineer", "Business Intelligence Analyst"]
  },
  {
    id: "emtech-robotics",
    shortName: "Applied Mechatronics & Robotics",
    category: "Executive MTech",
    title: "Executive MTech in Applied Mechatronics & Robotics",
    format: "Online core + practical project work; optional industry/campus immersion.",
    eligibility: "B.Tech/BE/M.Tech/MSc/MCA/MS (min. 4 semesters) + 2 years experience (last 5 years). 55% minimum (50% reserved).",
    duration: "2 years (4 semesters)",
    examPattern: "No entrance exam required. Semester assessments, project milestones; offline thesis route for regular MTech equivalency.",
    fee: "Total Fee: ₹3,70,000 (excluding optional campus/immersion fees)",
    features: "Systems integration labs (virtual + project), interdisciplinary curriculum, industry-linked projects, LMS & printable materials.",
    careerProspects: ["Robotics Engineer", "Automation Specialist", "Mechatronics Engineer", "Control Systems Engineer"]
  },
  {
    id: "emtech-ev",
    shortName: "Advanced Electrical Vehicle Systems",
    category: "Executive MTech",
    title: "Executive MTech in Advanced Electrical Vehicle Systems",
    format: "Online coursework with applied projects; optional campus engagement.",
    eligibility: "B.Tech/BE/M.Tech/MSc/MCA/MS (min. 4 semesters) + 2 years experience (last 5 years). 55% min (50% reserved).",
    duration: "2 years (4 semesters)",
    examPattern: "No entrance exam required. Semester assessments + project; offline thesis option for equivalency.",
    fee: "Total Fee: ₹3,70,000 (excluding optional campus/immersion fees)",
    features: "Battery management, power electronics, renewable integration, EV business models, project labs, LMS.",
    careerProspects: ["EV Systems Engineer", "Battery Management Engineer", "Power Electronics Engineer", "Automotive R&D Specialist"]
  },
  {
    id: "emtech-ai",
    shortName: "Artificial Intelligence",
    category: "Executive MTech",
    title: "Executive MTech in Artificial Intelligence",
    format: "Online core + intensive final project; optional campus immersion.",
    eligibility: "B.Tech/BE/M.Tech/MSc/MCA/MS (min. 4 semesters) + 2 years experience (last 5 years). 55% min (50% reserved).",
    duration: "2 years (4 semesters)",
    examPattern: "No entrance exam required. Semester assessments, major applied project; offline thesis option for equivalency (selection via exam + interview).",
    fee: "Total Fee: ₹4,25,000 (excluding optional campus/immersion fees)",
    features: "Advanced ML, deep learning, NLP, computer vision, AI ethics, industry projects, project mentorship.",
    careerProspects: ["AI Engineer", "Machine Learning Scientist", "NLP Engineer", "Computer Vision Specialist"]
  },
  {
    id: "emtech-blockchain",
    shortName: "Blockchain Technology & Big Data",
    category: "Executive MTech",
    title: "Executive MTech in Blockchain Technology & Big Data",
    format: "Online coursework with lab sessions and applied project work.",
    eligibility: "B.Tech/BE/MSc/MCA/ME/M.Tech (CS/IT/related); min. 1 year work experience or currently employed. 60% min (55% reserved; relaxations for experience).",
    duration: "2 years (4 semesters)",
    examPattern: "No entrance exam required. Semester assessments + hands-on project (Solidity, Python, big-data tools).",
    fee: "Total Fee: ₹3,27,000 (excluding optional campus/immersion fees)",
    features: "Smart contracts, cryptography, dApp development, tool-based labs, practical project mentorship.",
    careerProspects: ["Blockchain Developer", "dApp Developer", "Big Data Engineer", "Smart Contract Auditor"]
  },
  {
    id: "emtech-cloud",
    shortName: "Cloud Computing",
    category: "Executive MTech",
    title: "Executive MTech in Cloud Computing",
    format: "Online with practical labs, platform demos and projects.",
    eligibility: "B.Tech/BE/MSc/MCA/ME/M.Tech (CS/IT/related); minimum 1 year work experience. 60% min (55% reserved; relaxations per experience).",
    duration: "2 years (4 semesters)",
    examPattern: "No entrance exam required. Semester assessments, practical labs and final project; mandatory attendance for lab sessions.",
    fee: "Total Fee: ₹3,27,000 (excluding optional campus/immersion fees)",
    features: "Cloud architecture, security, virtualization, data warehousing, DevOps, hands-on labs (AWS/Azure/Hadoop), LMS & project mentoring.",
    careerProspects: ["Cloud Architect", "DevOps Engineer", "Cloud Security Specialist", "Data Center Engineer"]
  }
];

const eMastersPrograms = [
  {
    id: "emasters-ds",
    shortName: "Data Science & Data Analytics",
    category: "eMasters",
    title: "eMasters in Data Science & Data Analytics",
    format: "Fully online modular delivery (project/thesis option) with optional campus immersion.",
    eligibility: "B.Tech/BE/M.Tech/MSc/MCA/MS (min. 4 semesters). 55% min (50% reserved).",
    duration: "2 years (min. 4 semesters; max. 3 years / 6 semesters)",
    examPattern: "No entrance exam required. Semester/module assessments + project or thesis (minimum 36 credits).",
    fee: "Total Fee: ₹3,25,000 (excluding optional campus/immersion fees)",
    features: "Big data, decision analytics, ethics & privacy, project emphasis, recorded classes, LMS.",
    careerProspects: ["Data Analyst", "BI Developer", "Data Engineer", "Analytics Consultant"]
  },
  {
    id: "emasters-robotics",
    shortName: "Applied Mechatronics & Robotics",
    category: "eMasters",
    title: "eMasters in Applied Mechatronics & Robotics",
    format: "Online modular delivery with project/thesis; optional campus immersion.",
    eligibility: "B.Tech/BE/M.Tech/MSc/MCA/MS (min. 4 semesters) + working professionals (min. 2 years). 55% min (50% reserved).",
    duration: "2 years (min. 4 semesters; max. 3 years / 6 semesters)",
    examPattern: "No entrance exam required. Module assessments + project/thesis (36+ credits).",
    fee: "Total Fee: ₹3,55,000 (excluding optional campus/immersion fees)",
    features: "Industry-aligned projects, sensor & control systems labs, recorded sessions, LMS & mentorship.",
    careerProspects: ["Robotics Technician", "Automation Engineer", "Systems Integrator", "R&D Engineer"]
  },
  {
    id: "emasters-ev",
    shortName: "Advanced Electrical Vehicle Systems",
    category: "eMasters",
    title: "eMasters in Advanced Electrical Vehicle Systems",
    format: "Online modular curriculum with project option; optional campus immersion.",
    eligibility: "B.Tech/BE/M.Tech/MSc/MCA/MS (min. 4 semesters). 55% min (50% reserved).",
    duration: "2 years (min. 4 semesters; max. 3 years / 6 semesters)",
    examPattern: "No entrance exam required. Semester/module assessments + project (36+ credits).",
    fee: "Total Fee: ₹3,35,000 (excluding optional campus/immersion fees)",
    features: "Battery tech, power electronics, smart grids, market trends, practical projects, LMS.",
    careerProspects: ["EV Component Designer", "Charging Infrastructure Specialist", "Automotive Systems Engineer", "R&D Specialist"]
  }
];

const executiveMbaPrograms = [
  {
    id: "emba-finance",
    shortName: "Finance",
    category: "Executive MBA",
    title: "Executive MBA in Finance",
    format: "Blended online delivery (live + recorded) with mandatory attendance for core sessions.",
    eligibility: "Undergraduate degree (any discipline) + minimum 2 years work experience. 50% min (45% reserved; relaxations with additional experience).",
    duration: "2 years (4 semesters)",
    examPattern: "No entrance exam required. Semester assessments, capstone finance project and applied casework.",
    fee: "Total Fee: ₹3,07,000 (excluding optional campus/immersion fees)",
    features: "Corporate finance, risk & portfolio management, strategy, live case sessions, networking and career support.",
    careerProspects: ["Financial Analyst", "Corporate Finance Manager", "Investment Banker", "Portfolio Manager"]
  }
];

export const iitPrograms = [
  ...executiveMTechPrograms,
  ...eMastersPrograms,
  ...executiveMbaPrograms,
];
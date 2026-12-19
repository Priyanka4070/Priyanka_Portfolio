import profileImage from "../assets/images/profile.jpg.jpeg";
import kiitLogo from "../assets/images/KIIT-logo.png";
import kiitgoLogo from "../assets/images/KIITGO_logo.png";
import retainxLogo from "../assets/images/retainx-logo.svg";

import pythonCertPreview from "../assets/certificates/python-preview.png";
import cybersecurityCertPreview from "../assets/certificates/cybersecurity-preview.png";
import dataAnalysisCertPreview from "../assets/certificates/data-analysis-preview.png";
import pythonCertPdf from "../assets/certificates/Python.pdf";
import cybersecurityCertPdf from "../assets/certificates/Cybersecurity.pdf";
import dataAnalysisCertPdf from "../assets/certificates/Data Analysis.pdf";

/**
 * Centralized portfolio configuration for Priyanka Mondal.
 *
 * All personal details, links, resume filename, education dates, skills,
 * certifications, and projects are managed here so updates never require
 * editing component files.
 *
 * NOTE: Entries marked `isPlaceholder: true` or wrapped in brackets
 * (e.g., "[Add Graduation Year]") are intentionally left editable so that
 * no unverified scores, dates, credentials, or experience are invented.
 */

export const PERSONAL_INFO = {
  fullName: "Priyanka Mondal",
  monogram: "PM",
  greeting: "Hello, I'm",
  title: "B.Tech CSE | KIIT University | Odisha | India",
  shortTagline:
    "Computer Science and Engineering graduate building thoughtful, dependable software.",
  nationality: "Bangladesh",
  location: "Bangladesh",
  universityShort: "KIIT, Bhubaneswar",
  universityFull: "Kalinga Institute of Industrial Technology (KIIT)",
  universityLocation: "Bhubaneswar, Odisha, India",
  degree: "Bachelor of Technology (B.Tech)",
  department: "Computer Science and Engineering",

  // Replace these with your real contact details and profile URLs.
  email: "ms.priyankamondal66@gmail.com",
  emailIsPlaceholder: false,
  linkedinUrl: "https://www.linkedin.com/in/your-linkedin-handle",
  linkedinLabel: "linkedin.com/in/your-linkedin-handle",
  githubUrl: "https://github.com/Priyanka4070",
  githubLabel: "Priyanka4070",

  // Replace `src/assets/images/profile.jpg.jpeg` with another portrait,
  // or point the import at the top of this file to a new image.
  profileImage,
  profileImageAlt: "Portrait of Priyanka Mondal",

  // Place your PDF inside `public/resume/` and update the filename below.
  resumePath: `${import.meta.env.BASE_URL}resume/Priyanka_Mondal_Resume.pdf`,
  resumeFilename: "Priyanka_Mondal_Resume.pdf",

  heroIntro:
    "I am a Computer Science and Engineering graduate from Kalinga Institute of Industrial Technology (KIIT), Bhubaneswar. I am passionate about technology, software development, and creating meaningful digital experiences. I enjoy learning new technologies and developing solutions that solve real-world problems.",
};

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Certifications" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const ABOUT_CONTENT = {
  eyebrow: "About Me",
  heading:
    "Grounded in engineering fundamentals, curious about what comes next.",
  paragraphs: [
    "I am Priyanka Mondal, originally from Bangladesh, and a Computer Science and Engineering graduate from Kalinga Institute of Industrial Technology (KIIT) in Bhubaneswar, Odisha, India. Studying away from home taught me how to stay adaptable, communicate clearly across different perspectives, and approach unfamiliar challenges calmly.",
    "My interest in software development grew out of the satisfaction of turning an abstract idea into something structured, usable, and genuinely helpful. Whether I am designing a clean interface or working through the logic underneath it, I care about writing readable code and paying attention to the small details that make digital tools pleasant to use.",
    "I enjoy learning new technologies steadily rather than chasing every passing trend. When faced with a technical problem, I prefer to break it down into smaller parts, understand how each piece fits together, read documentation carefully, and test assumptions step by step until the solution feels solid.",
    "As I step into the next chapter of my career as an aspiring software developer, my goal is to contribute to a thoughtful engineering team, keep strengthening my core foundations, and build software that solves real, everyday problems cleanly and reliably.",
  ],
  quickFacts: [
    { label: "Full Name", value: "Priyanka Mondal" },
    { label: "Identity", value: "Computer Science Engineer" },
    { label: "Origin", value: "Bangladesh" },
    { label: "Degree", value: "B.Tech in CSE" },
    { label: "University", value: "KIIT, Bhubaneswar India" },
    { label: "Focus", value: "Software & Web Development" },
  ],
};

export const EDUCATION_DATA = [
  {
    id: "kiit-btech",
    level: "Undergraduate Degree",
    degree: "Bachelor of Technology (B.Tech)",
    specialization: "Computer Science and Engineering",
    institution: "Kalinga Institute of Industrial Technology (KIIT)",
    logo: kiitLogo,
    logoAlt: "Kalinga Institute of Industrial Technology (KIIT) logo",
    location: "Bhubaneswar, Odisha, India",
    durationLabel: "Duration",
    duration: "2022–2026",
    secondaryLabel: "Program",
    secondaryValue: "4 years",
    scoreLabel: "CGPA",
    score: "7.48",
    scoreScale: "10",
    description:
      "Completed undergraduate studies in Computer Science and Engineering, building a foundation across core computing principles, problem solving, and collaborative software development.",
    coursework: [],
    isEditablePlaceholder: false,
  },
  {
    id: "intermediate-12",
    level: "Higher Secondary",
    degree: "Intermediate – Class 12th (Science)",
    specialization: "Science Stream",
    institution: "Govt.pioneer girls college,khulna",
    location: "Bangladesh",
    durationLabel: "Year",
    duration: "2020",
    secondaryLabel: "Board",
    secondaryValue: "JESSORE",
    scoreLabel: "Percentage",
    score: "96%",
    scoreScale: "",
    description: "",
    coursework: [],
    isEditablePlaceholder: false,
  },
  {
    id: "matriculation-10",
    level: "Secondary",
    degree: "Matriculation – Class 10th",
    specialization: "",
    institution: "Kazdia Govt. higher secondary school,rupsha,khulna",
    location: "Bangladesh",
    durationLabel: "Year",
    duration: "2018",
    secondaryLabel: "Board",
    secondaryValue: "JESSORE",
    scoreLabel: "Percentage",
    score: "95%",
    scoreScale: "",
    description: "",
    coursework: [],
    isEditablePlaceholder: false,
  },
];

export const SKILL_CATEGORIES = [
  {
    id: "languages",
    index: "01",
    category: "Programming Languages",
    note: "Core languages for problem solving and application development.",
    icon: "Code2",
    items: [
      { name: "C", icon: "Braces", isPlaceholder: false },
      { name: "Python", icon: "Terminal", isPlaceholder: false },
      { name: "JavaScript", icon: "FileCode2", isPlaceholder: false },
      { name: "TypeScript", icon: "FileType2", isPlaceholder: false },
    ],
  },
  {
    id: "frontend",
    index: "02",
    category: "Frontend Development",
    note: "Responsive interfaces, semantic markup, and modern styling.",
    icon: "Layout",
    items: [
      { name: "HTML5", icon: "Globe", isPlaceholder: false },
      { name: "CSS3", icon: "Palette", isPlaceholder: false },
      { name: "React.js", icon: "Atom", isPlaceholder: false },
      { name: "Tailwind CSS", icon: "Wind", isPlaceholder: false },
    ],
  },
  {
    id: "backend",
    index: "03",
    category: "Backend Development",
    note: "Server-side runtime, REST APIs, and application logic.",
    icon: "Server",
    items: [
      { name: "Node.js", icon: "Cpu", isPlaceholder: false },
      { name: "Express.js", icon: "Webhook", isPlaceholder: false },
    ],
  },
  {
    id: "database",
    index: "04",
    category: "Database Management",
    note: "Relational and document databases and querying.",
    icon: "Database",
    items: [
      { name: "MongoDB", icon: "HardDrive", isPlaceholder: false },
      { name: "MySQL", icon: "Table2", isPlaceholder: false },
      { name: "SQL", icon: "SearchCode", isPlaceholder: false },
    ],
  },
  {
    id: "other",
    index: "05",
    category: "Other Technical Skills",
    note: "Core computer science foundations and system concepts.",
    icon: "Compass",
    items: [
      { name: "DSA", icon: "GitFork", isPlaceholder: false },
      { name: "OOP", icon: "Boxes", isPlaceholder: false },
      { name: "Networking", icon: "Network", isPlaceholder: false },
    ],
  },
];

/**
 * Replace placeholder entries with verified certificates only.
 * Save certificate images in `src/assets/certificates/` and import them above.
 */
export const CERTIFICATIONS_DATA = [
  {
    id: "cert-python",
    index: "01",
    category: "Programming",
    icon: "Terminal",
    title: "Python 101 for Data Science",
    organization: "Cognitive Class · IBM",
    date: "August 12, 2025",
    courseCode: "PY0101EN",
    description:
      "Successfully completed IBM Developer Skills Network course on cognitiveclass.ai covering Python fundamentals for data science and problem solving.",
    image: pythonCertPreview,
    imageAlt:
      "Python 101 for Data Science certificate awarded to Priyanka Mondal by Cognitive Class (IBM)",
    pdfUrl: pythonCertPdf,
    credentialUrl:
      "https://courses.cognitiveclass.ai/certificates/59d7ac5ebe344ebcabb5d2172477e86c",
  },
  {
    id: "cert-cybersecurity",
    index: "02",
    category: "Security",
    icon: "ShieldCheck",
    title: "Introduction to Cybersecurity",
    organization: "Cisco Networking Academy",
    date: "July 19, 2025",
    description:
      "Achieved student-level credential covering online safety fundamentals, common cyber threats and vulnerabilities, and organizational defense practices.",
    image: cybersecurityCertPreview,
    imageAlt:
      "Introduction to Cybersecurity certificate awarded to Priyanka Mondal by Cisco Networking Academy",
    pdfUrl: cybersecurityCertPdf,
    credentialUrl: "",
  },
  {
    id: "cert-data-analysis",
    index: "03",
    category: "Analytics",
    icon: "BarChart3",
    title: "Data Analysis with Python",
    organization: "Cognitive Class · IBM",
    date: "August 14, 2025",
    courseCode: "DA0101EN",
    description:
      "Successfully completed IBM Developer Skills Network course on cognitiveclass.ai focused on analyzing structured datasets and extracting insights with Python.",
    image: dataAnalysisCertPreview,
    imageAlt:
      "Data Analysis with Python certificate awarded to Priyanka Mondal by Cognitive Class (IBM)",
    pdfUrl: dataAnalysisCertPdf,
    credentialUrl:
      "https://courses.cognitiveclass.ai/certificates/16b1d24593b84289880b40454e4086a9",
  },
];

/**
 * Replace these editable template slots with your real completed projects.
 * Category filtering appears automatically once there are 4+ projects across
 * multiple distinct categories.
 */
export const PROJECTS_DATA = [
  {
    id: "kiitgo-transport-system",
    index: "01",
    repoName: "KiitGo-Transport-System",
    title: "KIITGO – Smart Bus Service Management System",
    category: "Full Stack",
    subtitle: "Campus Bus Tracking & Management Platform",
    year: "KIIT University",
    summary:
      "A full-stack, responsive web application designed for students and faculty of KIIT University to easily find, track, and manage campus bus transportation.",
    highlights: [
      {
        label: "Frontend",
        value:
          "React 19 (Create React App), React Router 7, Font Awesome, plain CSS",
      },
      {
        label: "Backend",
        value: "Node.js, Express.js 5 (Vercel Serverless Functions)",
      },
      {
        label: "Database",
        value: "MongoDB Atlas (Mongoose ODM)",
      },
      {
        label: "Security",
        value: "bcryptjs for secure password hashing",
      },
    ],
    technologies: [
      "React 19",
      "React Router 7",
      "Node.js",
      "Express.js 5",
      "MongoDB Atlas",
      "Mongoose",
      "bcryptjs",
      "Vercel",
    ],
    image: kiitgoLogo,
    imageFit: "contain",
    imageAlt: "KIITGO – Smart Bus Service Management System logo",
    flowNodes: [
      { label: "React", color: "#83A6CE" },
      { label: "Express", color: "#77B28C" },
      { label: "Atlas", color: "#E6C567" },
    ],
    githubUrl: "",
    liveUrl: "",
    isPlaceholder: false,
  },
  {
    id: "retainx-employee-retention",
    index: "02",
    repoName: "RetainX",
    title: "RetainX – Employee Retention Prediction System",
    category: "Machine Learning",
    subtitle: "HR Analytics & Retention Prediction",
    year: "March 2025",
    summary:
      "A machine learning project built to predict employee retention for HR decision-making, combining imbalance-aware preprocessing with clear visual storytelling for stakeholders.",
    highlights: [
      {
        label: "Models",
        value:
          "Random Forest and Logistic Regression for employee retention prediction",
      },
      {
        label: "Preprocessing",
        value: "Feature engineering and SMOTE for class imbalance handling",
      },
      {
        label: "Visualization",
        value:
          "Matplotlib and Seaborn charts highlighting key retention factors",
      },
      {
        label: "Impact",
        value: "Actionable HR insights to support stakeholder decision-making",
      },
    ],
    technologies: [
      "Python",
      "Scikit-learn",
      "Pandas",
      "SMOTE",
      "Matplotlib",
      "Seaborn",
    ],
    image: retainxLogo,
    imageFit: "contain",
    imageAlt: "RetainX – Employee Retention Prediction System emblem",
    flowNodes: [
      { label: "Pandas", color: "#83A6CE" },
      { label: "SMOTE", color: "#77B28C" },
      { label: "Model", color: "#E6C567" },
    ],
    githubUrl: "",
    liveUrl: "",
    isPlaceholder: false,
  },
];

export const EMAILJS_CONFIG = {
  // Configure via environment variables in `.env.local` (never hardcode private secrets).
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "",
};

export const CONTACT_CONTENT = {
  eyebrow: "Contact",
  heading: "Let's start a conversation.",
  intro:
    "I am open to discussing entry-level software development opportunities, internships, collaborations, or simply connecting with fellow developers. Feel free to reach out using the form or any of the direct channels below.",
};

/**
 * Builds a Gmail web compose URL pre-filled with recipient, optional subject,
 * and optional body so desktop visitors don't hit unconfigured mailto handlers.
 */
export function getGmailComposeUrl({ subject = "", body = "" } = {}) {
  const parts = [
    `view=cm`,
    `fs=1`,
    `tf=1`,
    `to=${encodeURIComponent(PERSONAL_INFO.email).replace("%40", "@")}`,
  ];
  if (subject) parts.push(`su=${encodeURIComponent(subject)}`);
  if (body) parts.push(`body=${encodeURIComponent(body)}`);
  return `https://mail.google.com/mail/?${parts.join("&")}`;
}

export const PERSONAL_INFO = {
  name: 'Surya P',
  brand: 'SURYA.DEV',
  identity: 'Aspiring Software Engineer',
  positioning: 'Aspiring Software Engineer | AI/ML | Agentic AI | Cloud & DevOps',
  availability: 'Open to AI/ML Internships & Full-Time Opportunities',
  location: 'India',
  email: 'surya.pmain2005@gmail.com',
  phone: '+91 8072364489',
  linkedin: 'https://linkedin.com/in/surya-p08',
  github: 'https://github.com/suryap-0812',
  educationSummary: 'B.E. Computer Science & Engineering · Sri Eshwar College of Engineering (2024 – 2028)',
  cgpa: '8.0 (up to fourth semester)',
};

export const HERO_JSON = `{
  "name": "Surya P",
  "role": "Aspiring Software Engineer",
  "focus": ["AI/ML", "LLMs", "Agentic AI", "Cloud & DevOps"],
  "languages": ["C++", "Python", "Java"],
  "interests": ["Cloud", "DevOps", "MLOps"],
  "open_to_work": true
}`;

export interface SkillCategory {
  title: string;
  tag: string;
  featured?: boolean;
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'AI / ML & Intelligent Systems',
    tag: 'PRIMARY FOCUS',
    featured: true,
    items: [
      'Machine Learning',
      'Deep Learning',
      'Natural Language Processing',
      'Large Language Models (LLMs)',
      'Generative AI',
      'AI Agents',
      'Retrieval-Augmented Generation (RAG)',
      'Computer Vision',
    ],
  },
  {
    title: 'Programming Languages',
    tag: 'LANGUAGES',
    items: ['C++', 'Python', 'Java', 'C'],
  },
  {
    title: 'Cloud Computing',
    tag: 'CLOUD',
    items: [
      'AWS EC2',
      'AWS S3',
      'CloudFront',
      'AWS Lambda',
      'DynamoDB',
      'RDS',
      'EKS',
      'Virtual Machines',
      'Load Balancers',
      'Virtual Private Networks',
    ],
  },
  {
    title: 'DevOps & Infrastructure',
    tag: 'DEVOPS',
    items: ['Docker', 'Kubernetes', 'Jenkins', 'CI/CD', 'Linux', 'Ubuntu', 'VMware'],
  },
  {
    title: 'Backend Development',
    tag: 'BACKEND',
    items: ['Python', 'FastAPI', 'Django', 'Node.js', 'REST APIs'],
  },
  {
    title: 'Databases',
    tag: 'DATA',
    items: ['MySQL', 'MongoDB', 'PostgreSQL', 'SQLite'],
  },
  {
    title: 'Core Computer Science',
    tag: 'CS CORE',
    items: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Database Management Systems',
      'Computer Networks',
      'Operating Systems',
    ],
  },
  {
    title: 'Developer Tools',
    tag: 'TOOLING',
    items: ['Git', 'GitHub', 'GitLab', 'Postman', 'VS Code', 'Pytest', 'Playwright', 'Ollama'],
  },
  {
    title: 'Frontend Development',
    tag: 'FRONTEND',
    items: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
];

export const EXPERIENCE = [
  {
    role: 'Student Intern – Full Stack Web Development',
    organization: 'Aptitude Guru Hem',
    date: 'December 2025',
    liveUrl: 'https://erp-frontend-o7c5.onrender.com',
    highlights: [
      'Designed and developed a role-based College ERP system with dedicated access for Students, Faculty, Administrators, and Parents.',
      'Implemented academic modules covering attendance management, examination handling, course administration, library operations, and real-time notifications.',
      'Integrated a payment gateway supporting UPI, credit/debit cards, and Net Banking.',
      'Implemented automated receipt generation and transaction tracking.',
    ],
    technologies: [
      'React.js',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
      'REST APIs',
      'Role-Based Access Control',
    ],
  },
];

export interface ProjectItem {
  title: string;
  category: string;
  status?: 'In Development';
  desc: string;
  contributionsTitle: string;
  contributions: string[];
  tags: string[];
  architecture: { name: string; desc: string }[];
}

export const PROJECTS: ProjectItem[] = [
  {
    title: 'CivicBridgeAI',
    category: 'AI-Powered Application · Personal Project',
    desc: 'Developed a voice-guided mobile application designed to simplify government form completion for rural and low-literacy populations.',
    contributionsTitle: 'Key Contributions',
    contributions: [
      'Developed an automated document processing pipeline using computer vision for form layout analysis and field extraction.',
      'Integrated multilingual Text-to-Speech and Speech-to-Text capabilities.',
      'Used NLP models to map spoken responses to corresponding form fields.',
      'Implemented real-time input validation and secure session-based data persistence.',
    ],
    tags: [
      'Python',
      'React Native',
      'NLP',
      'Expo',
      'NativeWind',
      'FastAPI',
      'MongoDB',
      'Gemini API',
      'OpenAI Whisper',
      'Tesseract OCR',
      'spaCy',
      'Docker',
    ],
    architecture: [
      { name: 'Mobile Client', desc: 'React Native · Expo · Multilingual STT/TTS' },
      { name: 'Vision & NLP API', desc: 'FastAPI · Tesseract OCR · spaCy · Whisper · Gemini' },
      { name: 'Persistence & Infra', desc: 'MongoDB · Docker Containerization' },
    ],
  },
  {
    title: 'SAGE – Personal AI Assistant',
    category: 'Agentic AI · Personal Project',
    desc: 'Built a modular Python-based AI agent using a locally hosted Qwen3:8B model through Ollama.',
    contributionsTitle: 'Key Contributions',
    contributions: [
      'Implemented multi-step planning and tool execution.',
      'Added schema validation and retry handling.',
      'Implemented human-in-the-loop approval.',
      'Developed SQLite-based memory and RAG capabilities.',
      'Integrated web search and Windows application launching.',
      'Implemented Playwright browser automation.',
      'Added automated testing using Pytest.',
    ],
    tags: [
      'Python',
      'Ollama',
      'Qwen3:8B',
      'HTTPX',
      'Pydantic',
      'SQLite',
      'Playwright',
      'Rich',
      'Pytest',
      'REST APIs',
      'RAG',
      'AI Agents',
    ],
    architecture: [
      { name: 'Local LLM Runtime', desc: 'Ollama · Qwen3:8B · Multi-step Planning' },
      { name: 'Agent Guardrails', desc: 'Pydantic Schema Validation · Retry & Human-in-the-Loop' },
      { name: 'Memory & Automation', desc: 'SQLite RAG Memory · Playwright · Pytest Suite' },
    ],
  },
  {
    title: 'ResumeAI – AI-Powered Resume Intelligence Platform',
    category: 'AI Engineering · Personal Project',
    status: 'In Development',
    desc: 'Building an AI-powered document intelligence system using locally hosted LLMs to extract and structure candidate profiles from resumes.',
    contributionsTitle: 'Planned Capabilities',
    contributions: [
      'Resume document extraction and structured information processing.',
      'Automated job discovery.',
      'Candidate-job matching.',
      'ATS-optimized resume generation workflows.',
    ],
    tags: [
      'Python',
      'FastAPI',
      'React.js',
      'TypeScript',
      'PostgreSQL',
      'SQLAlchemy',
      'Ollama',
      'Pydantic',
      'PyMuPDF',
      'Docker',
      'REST APIs',
    ],
    architecture: [
      { name: 'Frontend Client', desc: 'React.js · TypeScript' },
      { name: 'Extraction & LLM', desc: 'FastAPI · PyMuPDF · Ollama · Pydantic' },
      { name: 'Storage & Deployment', desc: 'PostgreSQL · SQLAlchemy · Docker' },
    ],
  },
];

export const CERTIFICATIONS = [
  { title: 'Java Foundations', issuer: 'Oracle', year: '2025' },
  { title: 'Design Thinking & Strategic Management', issuer: 'NPTEL', year: '' },
  { title: 'Mastering Data Structures & Algorithms using C and C++', issuer: 'Udemy', year: '2025' },
  { title: 'Introduction to Deep Learning', issuer: 'NVIDIA', year: '2025' },
];

export const ACHIEVEMENTS = [
  {
    title: 'LeetCode',
    details: ['Maximum Rating: 1651', 'Problems Solved: 150+', 'Global Rank: 163,860'],
  },
  {
    title: 'Eureka! – E-Cell, IIT Bombay',
    details: ['Shortlisted for Zonal Rounds – 2025'],
  },
];

export const EDUCATION = [
  {
    institution: 'Sri Eshwar College of Engineering',
    degree: 'B.E. Computer Science and Engineering',
    period: '2024 – 2028',
    score: 'CGPA: 8.0 (up to fourth semester)',
  },
  {
    institution: 'Vivek Vidyalaya Matric Higher Secondary School',
    degree: 'Higher Secondary Certificate (HSC)',
    period: '2023 – 2024',
    score: 'Percentage: 92.1%',
  },
  {
    institution: 'Vivek Vidyalaya Matric Higher Secondary School',
    degree: 'Secondary School Leaving Certificate (SSLC)',
    period: '2021 – 2022',
    score: 'Percentage: 91.6%',
  },
];

export const LEARNING_DOMAINS = [
  {
    domain: 'Artificial Intelligence',
    topics: [
      'Machine Learning',
      'Deep Learning',
      'Generative AI',
      'Large Language Models',
      'Agentic AI',
      'Retrieval-Augmented Generation',
      'AI System Development',
    ],
  },
  {
    domain: 'Core Computer Science',
    topics: [
      'Data Structures and Algorithms',
      'Operating Systems',
      'Database Management Systems',
      'Computer Networks',
      'Object-Oriented Programming',
      'System Design',
    ],
  },
  {
    domain: 'Cloud & DevOps',
    topics: [
      'AWS',
      'Docker',
      'Kubernetes',
      'Jenkins',
      'CI/CD',
      'Infrastructure as Code',
      'MLOps',
    ],
  },
  {
    domain: 'Software Engineering',
    topics: [
      'Backend Engineering',
      'Distributed Systems',
      'API Design',
      'Scalable Architecture',
      'Design Patterns',
    ],
  },
];

import speakmatePreview from '../assets/projects/speakmate-ai.jpg';
import mlCertificatePreview from '../assets/ml-certificate-preview.png';

export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  skills: {
    name: string;
    highlight?: string;
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  image: string;
  imageAlt: string;
  githubUrl: string;
  liveUrl: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  status: string;
  focusArea: string;
  issuedDate?: string;
  certificateCode?: string;
  previewImage?: string;
  fileUrl?: string;
  credentialUrl?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  highlights: string[];
  current?: boolean;
}

export interface RoadmapStep {
  step: string;
  title: string;
  focus: string;
  tags: string[];
}

export const PORTFOLIO_PROFILE = {
  name: 'Vinoth Babu',
  roleTitle: 'Aspiring AI Engineer',
  initials: 'VB',
  educationShort: 'B.Tech Information Technology',
  college: 'Rathinam Technical Campus',
  status: 'Third-year student',
  careerGoal: 'Aspiring AI Engineer',
  focusSummary: 'AI & Machine Learning Applications',
  location: 'Coimbatore, Tamil Nadu, India',
  phone: '8637453867',
  githubUrl: 'https://github.com/vinothbabus12',
  githubHandle: 'vinothbabus12',
  linkedinUrl: 'https://www.linkedin.com/in/vinoth-babu-s-401487340',
  linkedinHandle: 'in/vinoth-babu-s-401487340',
  leetcodeUrl: 'https://leetcode.com/u/vinothbabu7/',
  leetcodeHandle: 'vinothbabu7',
  contactEmail: 'vinothbabu679@gmail.com',
  formEndpoint: '',
  resumeUrl: '/Vinoth_Resume2.pdf',
  resumeFilename: 'Vinoth_Babu_Resume.pdf',
  heroRoles: [
    'Aspiring AI Engineer',
    'Machine Learning Enthusiast',
    'AI Application Builder',
  ],
  heroTagline:
    'I am an Information Technology student passionate about Artificial Intelligence, Machine Learning, Deep Learning, and building practical AI-powered applications. I enjoy solving problems and developing user-friendly solutions using modern technologies.',
  aboutIntro:
    'I am an Information Technology student passionate about Artificial Intelligence, Machine Learning, Deep Learning, and building practical AI-powered applications. I enjoy solving problems and developing user-friendly solutions using modern technologies.',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home', sectionId: 'home' },
  { label: 'About', href: '#about', sectionId: 'about' },
  { label: 'Skills', href: '#skills', sectionId: 'skills' },
  { label: 'Projects', href: '#projects', sectionId: 'projects' },
  { label: 'Certifications', href: '#certifications', sectionId: 'certifications' },
  { label: 'Education', href: '#education', sectionId: 'education' },
  { label: 'Contact', href: '#contact', sectionId: 'contact' },
];

export const ABOUT_PILLARS = [
  {
    id: 'education',
    label: 'Education',
    title: 'B.Tech Information Technology',
    detail: 'Third-year undergraduate at Rathinam Technical Campus building strong CS & software engineering foundations.',
  },
  {
    id: 'interests',
    label: 'Core Interests',
    title: 'Artificial Intelligence & Machine Learning',
    detail: 'Exploring machine learning, natural language processing, and practical AI-powered user experiences.',
  },
  {
    id: 'career-goal',
    label: 'Career Goal',
    title: 'Aspiring AI Engineer',
    detail: 'Focused on designing and delivering reliable, user-friendly AI-powered applications with modern frameworks.',
  },
  {
    id: 'mindset',
    label: 'Learning Mindset',
    title: 'Build, Iterate, Ship',
    detail: 'Continuously sharpening problem-solving through real-world projects, structured coursework, and hands-on practice.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages for problem-solving and application logic',
    accent: 'from-violet-500/20 to-indigo-500/10',
    skills: [
      { name: 'Java' },
      { name: 'Python' },
      { name: 'JavaScript' },
    ],
  },
  {
    id: 'web',
    title: 'Web Development',
    subtitle: 'Frontend interfaces and Python API backends',
    accent: 'from-purple-500/20 to-fuchsia-500/10',
    skills: [
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'JavaScript' },
      { name: 'Flask' },
      { name: 'FastAPI' },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI / Machine Learning',
    subtitle: 'Foundations of modern intelligence and language models',
    accent: 'from-indigo-500/20 to-violet-500/10',
    skills: [
      { name: 'Machine Learning' },
      { name: 'Deep Learning' },
      { name: 'NLP' },
      { name: 'Transformers' },
      { name: 'LLM Fundamentals' },
      { name: 'RAG Fundamentals' },
    ],
  },
  {
    id: 'tools-db',
    title: 'Tools and Database',
    subtitle: 'Version control, IDE tooling, authentication, and data stores',
    accent: 'from-violet-500/20 to-sky-500/10',
    skills: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'VS Code' },
      { name: 'Firebase' },
      { name: 'SQLite' },
      { name: 'MySQL' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'speakmate-ai',
    title: 'SpeakMate AI',
    category: 'Conversational AI Assistant',
    description:
      'An AI-powered English speaking practice assistant that helps users improve their spoken English through interactive AI conversations.',
    technologies: ['Python', 'FastAPI', 'React', 'Firebase', 'Gemini AI'],
    image: speakmatePreview,
    imageAlt: 'SpeakMate AI dark-mode voice conversation assistant interface preview',
    githubUrl: '',
    liveUrl: 'https://speak-mate-d4f2d.web.app',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ml-beginners-simplilearn',
    title: 'Machine Learning for Beginners',
    issuer: 'Simplilearn SkillUp',
    status: 'Completed',
    issuedDate: '19th December 2026',
    certificateCode: '11184591',
    focusArea: 'Gained foundational knowledge of Machine Learning concepts and their applications in solving real-world problems.',
    previewImage: mlCertificatePreview,
    fileUrl: '/ML_Certificate.pdf',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech-it',
    degree: 'B.Tech Information Technology',
    institution: 'Rathinam Technical Campus',
    period: 'Third-Year Student (Current)',
    scoreLabel: 'CGPA',
    scoreValue: '7.79',
    highlights: [
      'Core focus on Java programming, Data Structures, Databases, and Web Technologies',
      'Building applied AI and full-stack software projects alongside coursework',
    ],
    current: true,
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Education',
    institution: 'Higher Secondary Schooling',
    period: 'Completed',
    scoreLabel: 'Score',
    scoreValue: '82%',
    highlights: ['Strong foundation in mathematics, computing, and analytical problem-solving'],
  },
  {
    id: 'sslc',
    degree: 'SSLC',
    institution: 'Secondary School Leaving Certificate',
    period: 'Completed',
    scoreLabel: 'Score',
    scoreValue: '79%',
    highlights: ['Consistent academic grounding across core science and mathematics subjects'],
  },
];

export const LEARNING_ROADMAP: RoadmapStep[] = [
  {
    step: '01',
    title: 'Python for AI',
    focus: 'Writing clean Python scripts, data manipulation, and modular API services for AI pipelines.',
    tags: ['Python', 'FastAPI', 'Data Handling'],
  },
  {
    step: '02',
    title: 'Machine Learning',
    focus: 'Regression, classification, feature preparation, and practical model validation techniques.',
    tags: ['Supervised Learning', 'Evaluation', 'Scikit Concepts'],
  },
  {
    step: '03',
    title: 'Deep Learning with PyTorch',
    focus: 'Neural network fundamentals, tensors, autograd, training loops, and model optimization.',
    tags: ['PyTorch', 'Neural Networks', 'Backpropagation'],
  },
  {
    step: '04',
    title: 'NLP and Transformers',
    focus: 'Tokenization, embeddings, attention mechanisms, and sequence modeling for text understanding.',
    tags: ['NLP', 'Self-Attention', 'Transformers'],
  },
  {
    step: '05',
    title: 'Large Language Models',
    focus: 'Prompt engineering, inference workflows, context windows, and LLM application integration.',
    tags: ['LLMs', 'Prompt Design', 'AI APIs'],
  },
  {
    step: '06',
    title: 'Retrieval-Augmented Generation (RAG)',
    focus: 'Document chunking, semantic retrieval pipelines, and grounded response generation.',
    tags: ['RAG', 'Context Grounding', 'Pipelines'],
  },
  {
    step: '07',
    title: 'Vector Databases',
    focus: 'Indexing dense embeddings and executing fast similarity search for intelligent retrieval apps.',
    tags: ['Embeddings', 'Similarity Search', 'Vector Indexing'],
  },
];

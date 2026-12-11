import fundsparkImg from '../assets/images/project_fundspark_1796960416015.jpg';
import eyegazeImg from '../assets/images/project_eyegaze_mouse_1796960415427.jpg';
import resumeboostImg from '../assets/images/project_resumeboost_1796960417821.jpg';
import mindMeshImg from '../assets/images/project_mind_mesh_1796960417230.jpg';
import bloomHabitImg from '../assets/images/project_bloom_habit_1796960418681.jpg';
import microgreenIotImg from '../assets/images/project_microgreen_iot_1796960419408.jpg';

export type ProjectCategory = 'All' | 'AI' | 'Web' | 'Blockchain' | 'Systems/IoT';

export type CertificateCategory = 'All' | 'Hackathons' | 'Courses';

export interface ProjectItem {
  id: string;
  title: string;
  featured: boolean;
  categories: Exclude<ProjectCategory, 'All'>[];
  description: string;
  tech: string[];
  context: string;
  githubUrl: string | null;
  imageSrc: string;
  imageAlt: string;
}

export interface SkillGroup {
  id: string;
  index: string;
  category: string;
  items: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  category: Exclude<CertificateCategory, 'All'>;
  typeLabel: string;
  issuer: string;
  date: string;
  credentialCode?: string;
  imageSrc: string;
}

export const PROFILE = {
  name: 'Hamsapriya DC',
  headline: 'AI & ML Student · REVA University, Bengaluru',
  intro:
    "I'm a second-year B.Tech CSE (AI & ML) student who enjoys turning ideas into working projects, from computer vision and blockchain to IoT and web apps.",
  email: 'hamsapriyadc@gmail.com',
  githubUrl: 'https://github.com/hamsapriyadc27',
  githubHandle: 'hamsapriyadc27',
  linkedinUrl: 'https://www.linkedin.com/in/hamsapriya-dc-1568073b1/',
  linkedinHandle: 'hamsapriya-dc',
  location: 'Bengaluru, India',
  portraitUrl: '/assets/aistudio/image_f1d6ef66.png',
  resumeUrl: '/assets/aistudio/Hamsapriya_DC_Resume__1__4b2e1238.pdf',
  resumeFileName: 'Hamsapriya_DC_Resume.pdf',
};

export const EDUCATION = {
  degree: 'B.Tech in Computer Science and Engineering (AI & ML)',
  institution: 'REVA University, Bengaluru',
  year: 'Currently in second year',
  highlights: [
    'Building across computer vision, blockchain, IoT, and web applications',
    'Smart Microgreen Irrigation System selected by teachers for a university expo',
    'Participated in Aarambh Hackathon, HACK.ALGO, and REVA Web Hackathon',
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    index: '01',
    category: 'Languages',
    items: ['Python', 'C', 'JavaScript', 'TypeScript', 'SQL', 'Solidity'],
  },
  {
    id: 'web',
    index: '02',
    category: 'Web',
    items: ['HTML', 'CSS', 'React', 'Tailwind CSS'],
  },
  {
    id: 'ai-data',
    index: '03',
    category: 'AI and Data',
    items: ['OpenCV', 'MediaPipe', 'Pandas', 'NumPy', 'Data analysis', 'Data visualization'],
  },
  {
    id: 'blockchain-iot',
    index: '04',
    category: 'Blockchain and IoT',
    items: ['Smart contracts', 'Hardhat', 'ethers.js', 'ESP32', 'Blynk'],
  },
  {
    id: 'tools',
    index: '05',
    category: 'Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Google AI Studio', 'Antigravity'],
  },
  {
    id: 'core',
    index: '06',
    category: 'Core',
    items: ['Data structures and algorithms'],
  },
];

export const PROJECT_FILTERS: ProjectCategory[] = [
  'All',
  'AI',
  'Web',
  'Blockchain',
  'Systems/IoT',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'fundspark',
    title: 'FundSpark: Crowdfunding Platform',
    featured: true,
    categories: ['Web'],
    description:
      'A crowdfunding platform prototype built at the REVA Web Hackathon by a team of 4. I built the creator dashboard, where project creators upload their projects.',
    tech: ['Web', 'localStorage'],
    context: 'REVA Web Hackathon · Team of 4',
    githubUrl: null,
    imageSrc: fundsparkImg,
    imageAlt: 'Laptop showing an upward crowdfunding chart interface on a dark desk for FundSpark',
  },
  {
    id: 'eyegaze-mouse',
    title: 'EyeGaze Mouse',
    featured: true,
    categories: ['AI'],
    description:
      'Hands-free cursor control using eye movements from a webcam, with calibration, blink-to-click and dwell clicking.',
    tech: ['Python', 'OpenCV', 'MediaPipe'],
    context: 'Computer Vision · Accessibility',
    githubUrl: 'https://github.com/hamsapriyadc27/AIFE',
    imageSrc: eyegazeImg,
    imageAlt: 'Macro photograph of a dark precision optical camera lens with cobalt tracking rings for EyeGaze Mouse',
  },
  {
    id: 'resumeboost',
    title: 'ResumeBoost',
    featured: false,
    categories: ['AI', 'Web'],
    description:
      'AI-powered student resume improvement assistant that evaluates ATS compatibility, scores impact deterministically, matches job descriptions, identifies skill gaps, and supports line-by-line AI rewrites and DOCX export.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Express', 'Gemini API', 'Supabase'],
    context: 'Full-Stack Web · Career Readiness',
    githubUrl: 'https://github.com/hamsapriyadc27/ResumeBoost',
    imageSrc: resumeboostImg,
    imageAlt: 'Structured editorial paper sheets and fountain pen over a subtle cobalt alignment grid for ResumeBoost',
  },
  {
    id: 'mind-mesh',
    title: 'MIND MESH',
    featured: false,
    categories: ['AI', 'Blockchain'],
    description:
      'Hackathon project that automates startup tasks such as lead classification and task prioritisation, with decisions logged on the Shardeum blockchain.',
    tech: ['JavaScript', 'Solidity', 'Hardhat', 'ethers.js'],
    context: 'Hackathon Project · Shardeum',
    githubUrl: 'https://github.com/hamsapriyadc27/startup-ai-shardeum-MIND-MESH-',
    imageSrc: mindMeshImg,
    imageAlt: 'Isometric interlocking dark titanium hexagonal nodes linked by cobalt fiber pathways for MIND MESH',
  },
  {
    id: 'bloom-habit-tracker',
    title: 'Bloom Habit Tracker',
    featured: false,
    categories: ['Web'],
    description:
      'Habits grow into plants as streaks build, with analytics and a mood and sleep log.',
    tech: ['React', 'TypeScript', 'Google AI Studio'],
    context: 'Web Application',
    githubUrl: 'https://github.com/hamsapriyadc27/Habbit_tracker',
    imageSrc: bloomHabitImg,
    imageAlt: 'Young green plant sprout with dew droplets growing in a matte black ceramic planter for Bloom Habit Tracker',
  },
  {
    id: 'smart-microgreen-irrigation',
    title: 'Smart Microgreen Irrigation System',
    featured: false,
    categories: ['Systems/IoT'],
    description:
      'Soil-moisture-based irrigation with cloud monitoring, selected by teachers and presented at a university expo.',
    tech: ['ESP32', 'Relay'],
    context: 'University Expo Selection',
    githubUrl: null,
    imageSrc: microgreenIotImg,
    imageAlt: 'Lush microgreens in a dark hydroponic tray beside a copper-traced microcontroller board for Smart Microgreen Irrigation System',
  },
];

export const CERTIFICATE_FILTERS: CertificateCategory[] = ['All', 'Hackathons', 'Courses'];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'aarambh-hackathon',
    title: 'Aarambh Hackathon',
    category: 'Hackathons',
    typeLabel: 'Certificate of Participation',
    issuer: 'ORION Club, School of CSE, REVA University, Bengaluru',
    date: '12 November 2026',
    imageSrc: '/assets/aistudio/cert-aarambh_d98953d2.jpg',
  },
  {
    id: 'hack-algo',
    title: 'HACK.ALGO',
    category: 'Hackathons',
    typeLabel: 'Certificate of Participation',
    issuer: 'GDG On Campus REVA University & Algorand Blockchain Club (Hack2Skill)',
    date: '10–11 April 2026',
    imageSrc: '/assets/aistudio/cert-hackalgo_22255282.jpg',
  },
  {
    id: 'udemy-dsa-python',
    title: 'The Complete Data Structures and Algorithms Course in Python',
    category: 'Courses',
    typeLabel: 'Certificate of Completion · 46.5 hours',
    issuer: 'Udemy · Instructor: Elshad Karimov',
    date: '18 November 2026',
    credentialCode: 'UC-82fb5d03-8634-4276-925b-c090e924acf6',
    imageSrc: '/assets/aistudio/cert-udemy-dsa_c11c75b0.jpg',
  },
  {
    id: 'ibm-python-ds',
    title: 'Python for Data Science',
    category: 'Courses',
    typeLabel: 'Completion Certificate · 20 hours',
    issuer: 'IBM SkillsBuild (Cognitive Class)',
    date: '24 April 2026',
    credentialCode: 'PY0101EN+V3',
    imageSrc: '/assets/aistudio/cert-python-ds_be57e317.jpg',
  },
  {
    id: 'ibm-data-analysis',
    title: 'Data Analysis with Python',
    category: 'Courses',
    typeLabel: 'Completion Certificate · 3 hours',
    issuer: 'IBM SkillsBuild (Cognitive Class)',
    date: '24 April 2026',
    credentialCode: 'DA0101EN+V1',
    imageSrc: '/assets/aistudio/cert-data-analysis_415de1f9.jpg',
  },
  {
    id: 'ibm-data-viz',
    title: 'Data Visualization with Python',
    category: 'Courses',
    typeLabel: 'Completion Certificate · 3 hours',
    issuer: 'IBM SkillsBuild (Cognitive Class)',
    date: '24 April 2026',
    credentialCode: 'DV0101EN+V2',
    imageSrc: '/assets/aistudio/cert-data-viz_1947cdc8.jpg',
  },
  {
    id: 'be10x-ai-tools',
    title: 'AI Tools and ChatGPT Workshop',
    category: 'Courses',
    typeLabel: 'Certificate of Completion',
    issuer: 'be10x',
    date: '7 June 2026',
    imageSrc: '/assets/aistudio/cert-be10x_9c456111.jpg',
  },
];

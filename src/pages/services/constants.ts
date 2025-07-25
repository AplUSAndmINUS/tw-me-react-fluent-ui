import { IAboutPercentagePoint, IAboutBulletPoint } from './services.types';

const ABOUT_PROFESSIONAL_SUMMARY =
  'Architect of transformative systems, brand experiences, and human-centric technology. I specialize in modular web development, integrated IT infrastructure, and scalable design ecosystems—with a focus on emotional clarity, strategic innovation, and long-term impact.<br /><br />As the founder of Fluxline, I bring together advanced architecture, creative storytelling, and intentional coaching to help clients build not just solutions—but philosophies that evolve with them..';

const ABOUT_BULLET_POINTS: IAboutBulletPoint[] = [
  {
    name: 'Personable and Approachable',
    description:
      'I prioritize human connection and empathy—building systems around how people feel, think, and grow.',
  },
  {
    name: 'Technologically Curious',
    description:
      'I integrate emerging trends in design, AI, and backend architecture to fuel innovation and unlock new possibilities.',
  },
  {
    name: 'Intentional Learner',
    description:
      'My process is iterative and expansive—driven by a commitment to growth, clarity, and adaptive evolution.',
  },
  {
    name: 'Creative & Modular Thinker',
    description:
      'I architect brands and systems that flex, scale, and resonate—balancing creativity with precision.',
  },
  {
    name: 'Detail-crafted',
    description:
      'Every element is designed with clarity and care, from backend logic to frontend flow to the emotional cadence of copy.',
  },
  {
    name: 'Problem alchemist',
    description:
      'I synthesize complexity into elegance—translating tangled systems into streamlined, actionable solutions.',
  },
  {
    name: 'Proactive strategist',
    description:
      'I don’t wait for clarity--I design it. I move early, test intelligently, and pivot with intention.',
  },
  {
    name: 'Results + resonance',
    description:
      'I deliver outcomes clients can measure—and frameworks they can feel. Impact isn’t just numeric, it’s experiential.',
  },
];

const ABOUT_PERCENTAGE_POINTS: IAboutPercentagePoint[] = [
  {
    name: 'design thinking',
    percentage: 100,
  },
  {
    name: 'figma prototyping',
    percentage: 100,
  },
  {
    name: 'relational brand design',
    percentage: 99,
  },
  {
    name: 'creative direction',
    percentage: 99,
  },
  {
    name: 'oral/written communication',
    percentage: 99,
  },
  {
    name: 'personal & business coaching',
    percentage: 98,
  },
  {
    name: 'experience strategy',
    percentage: 98,
  },
  {
    name: 'frontend development',
    percentage: 98,
  },
  {
    name: 'cloud & hybrid solutions',
    percentage: 97,
  },
  {
    name: 'backend development',
    percentage: 97,
  },
  {
    name: 'cross-functional team leadership',
    percentage: 96,
  },
  {
    name: 'systems architecture',
    percentage: 95,
  },
  {
    name: 'IT strategy & consulting',
    percentage: 95,
  },
  {
    name: 'project management',
    percentage: 95,
  },
  {
    name: 'business structuring',
    percentage: 94,
  },
  {
    name: 'ai integration & automation',
    percentage: 93,
  },
  {
    name: 'legal architecture',
    percentage: 92,
  },
  {
    name: 'motion design',
    percentage: 89,
  },
];

// Services-specific data
const SERVICES_BULLET_POINTS: IAboutBulletPoint[] = [
  {
    name: 'information technology & systems consulting',
    description:
      'Modular IT strategies, infrastructure planning, and tech stack alignment for startups, creators, and visionary brands.',
    route: '/services/consulting',
  },
  {
    name: 'Web & Application Development',
    description:
      'Crafting full-stack digital products using modern technologies—with an emphasis on modularity, usability, and long-term maintainability.',
    route: '/services/development',
  },
  {
    name: 'Brand Identity & Experience Design',
    description:
      'End-to-end brand architecture and emotionally intelligent UI/UX design that reflects your evolution and resonates.',
    route: '/services/design',
  },
  {
    name: 'Coaching, Education & Leadership',
    description:
    'Transformational coaching, founder mentorship, and emotionally intelligent team leadership for those who build with purpose.',
    route: '/services/education-training',
  },
  {
    name: 'Intentional Wellness & Personal Training',
    description:
    'Fitness and life training through a systems lens. Tailored programs for founders and creatives to align body, mind, and mission.',
    route: '/services/personal-training',
  },
  {
    name: 'Strategic Business & Legal Architecture',
    description:
      'Designing layered business ecosystems—from LLC structuring to asset protection—with a focus on longevity, tax efficiency, and legacy.',
    route: '/services/business',
  },
];

const EDUCATION_TRAINING_BULLET_POINTS: IAboutBulletPoint[] = [
  {
    name: 'React Development',
    description: 'Comprehensive training on React.js and its ecosystem',
  },
  {
    name: 'TypeScript Fundamentals',
    description: 'Learn TypeScript from basics to advanced concepts',
  },
  {
    name: 'Design Systems',
    description: 'Building scalable design systems for teams',
  },
  {
    name: 'User Experience Design',
    description: 'UX principles and practical application workshops',
  },
  {
    name: 'Agile Methodologies',
    description: 'Understanding Agile principles and practices',
  },
  {
    name: 'Figma Prototyping',
    description: 'Hands-on training in Figma for UI/UX design',
  },
  {
    name: 'Web Performance Optimization',
    description: 'Techniques to enhance web application performance',
  },
  {
    name: 'Accessibility Best Practices',
    description: 'Creating inclusive digital experiences for all users',
  },
];

const PERSONAL_TRAINING_BULLET_POINTS: IAboutBulletPoint[] = [
  {
    name: 'Personalized Fitness Plans',
    description:
      'Custom workout and nutrition plans tailored to individual goals',
  },
  {
    name: 'One-on-One Coaching',
    description:
      'Dedicated coaching sessions for personalized guidance and support',
  },
  {
    name: 'Health and Wellness',
    description:
      'Comprehensive programs focusing on physical and mental well-being',
  },
  {
    name: 'Nutrition Advice',
    description: 'Guidance on healthy eating habits and meal planning',
  },
  {
    name: 'Online Training Programs',
    description: 'Flexible online training options for remote clients',
  },
];

const BUSINESS_BULLET_POINTS: IAboutBulletPoint[] = [
  {
    name: 'Business Structuring',
    description: 'LLC structuring, asset protection, and tax efficiency',
  },
  {
    name: 'Legal Architecture',
    description: 'Designing legal frameworks for business longevity',
  },
  {
    name: 'Strategic Planning',
    description: 'Long-term business strategy and operational planning',
  },
  {
    name: 'Financial Systems Design',
    description: 'Building financial models and cash flow management systems',
  },
  {
    name: 'Brand Evolution Strategy',
    description: 'Guiding brand growth through strategic pivots and innovation',
  },
  {
    name: 'Brand Modularity',
    description: 'Creating flexible brand systems that adapt to change',
  }
];

const CONSULTING_BULLET_POINTS: IAboutBulletPoint[] = [
  {
    name: 'Technical & Cloud Architecture',
    description: 'System design and technology stack recommendations',
  },
  {
    name: 'Infrastructure Planning',
    description: 'Scalable infrastructure solutions for startups',
  },
  {
    name: 'Hybrid Compute Workflows',
    description: 'Optimizing workflows across cloud and on-premises systems',
  },
  {
    name: 'Cloud Optimization',
    description: 'Improving cloud infrastructure efficiency and cost',
  },
  {
    name: 'Systems Integration',
    description: 'Connecting disparate systems for seamless operations',
  },
  {
    name: 'Scalable Ops Design',
    description: 'Designing operations that grow with your business',
  },
  {
    name: 'Code Review & Optimization',
    description: 'Performance improvements and best practices implementation',
  },
  {
    name: 'Team Process Improvement',
    description: 'Agile methodologies and workflow optimization',
  },
  {
    name: 'Digital Transformation & Optimization',
    description: 'Strategic guidance for modernizing legacy systems',
  },
];

const DEVELOPMENT_BULLET_POINTS: IAboutBulletPoint[] = [
  {
    name: 'Frontend Development',
    description: 'React, TypeScript, and modern JavaScript frameworks',
  },
  {
    name: 'Backend Systems',
    description: 'Node.js, APIs, and database integration',
  },
  {
    name: 'API Development',
    description: 'Building and integrating RESTful APIs',
  },
  {
    name: 'UI/UX Design and Prototyping',
    description: 'Creating user-friendly interfaces and interactive prototypes',
  },
  {
    name: 'Cloud Solutions',
    description: 'Azure, AWS deployment and cloud architecture',
  },
  {
    name: 'Mobile Applications',
    description: 'React Native and progressive web applications',
  },
];

const DESIGN_BULLET_POINTS: IAboutBulletPoint[] = [
  {
    name: 'User Interface Design',
    description: 'Modern, accessible, and responsive UI design',
  },
  {
    name: 'User Experience Research',
    description: 'User testing, interviews, and usability analysis',
  },
  {
    name: 'Prototyping',
    description: 'Interactive prototypes and design validation',
  },
  {
    name: 'Design Systems',
    description: 'Scalable component libraries and style guides',
  },
];

const SERVICES_EXPORTS = {
  ABOUT_BULLET_POINTS,
  ABOUT_PERCENTAGE_POINTS,
  ABOUT_PROFESSIONAL_SUMMARY,
  BUSINESS_BULLET_POINTS,
  SERVICES_BULLET_POINTS,
  PERSONAL_TRAINING_BULLET_POINTS,
  EDUCATION_TRAINING_BULLET_POINTS,
  CONSULTING_BULLET_POINTS,
  DEVELOPMENT_BULLET_POINTS,
  DESIGN_BULLET_POINTS,
};

export default SERVICES_EXPORTS;

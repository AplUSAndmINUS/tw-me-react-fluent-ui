import {
  IAboutContent,
  IAboutPercentagePoint,
  IAboutBulletPoint,
} from './services.types';

const ABOUT_PROFESSIONAL_SUMMARY =
  'Dynamic and results-driven software engineer with expertise in web development, systems integration, and IT management. Skilled in leading strategic initiatives, building strong stakeholder relationships, and driving technical innovations with a focus on user-centric design, continuous improvement, and design thinking.';

const ABOUT_CONTENT: IAboutContent[] = [
  {
    title: 'About Me',
    description:
      'I am a software engineer with a passion for building scalable and efficient systems.',
    image: 'assets/images/LinkedInTerenceW1024x1536.jpeg',
  },
];

const ABOUT_BULLET_POINTS: IAboutBulletPoint[] = [
  {
    name: 'Personable and approachable',
    description:
      'focuses on the human element and experience of users in my creative processes',
  },
  {
    name: 'Passionate about technology',
    description:
      'enthusiastic about the latest trends in technology and design to utilize in my projects and creativity',
  },
  {
    name: 'Dedicated to learning',
    description:
      'always looking for new ways to improve my skills and knowledge',
  },
  {
    name: 'Creative & Innovative',
    description: 'thrives on creativity and innovation',
  },
  {
    name: 'Detail-oriented',
    description: 'meticulous attention to detail and a commitment to quality',
  },
  {
    name: 'Problem solver',
    description:
      'enjoys tackling complex problems and finding innovative solutions',
  },
  {
    name: 'Proactive',
    description:
      'takes initiative and is always looking for ways to improve processes and systems',
  },
  {
    name: 'Results-driven',
    description:
      'focused on achieving results and delivering value to clients and stakeholders',
  },
];

const ABOUT_PERCENTAGE_POINTS: IAboutPercentagePoint[] = [
  {
    name: 'Problem Solving',
    percentage: 100,
    description:
      'I have a strong understanding of Problem Solving and its ecosystem.',
  },
  {
    name: 'Tailwind CSS / SCSS',
    percentage: 100,
    description:
      'I have a strong understanding of Tailwind CSS and its ecosystem.',
  },
  {
    name: 'Design Thinking',
    percentage: 99,
    description:
      'I have a strong understanding of Design Thinking and its ecosystem.',
  },
  {
    name: 'User-focused Design',
    percentage: 99,
    description:
      'I have a strong understanding of Human-Centred Design and its ecosystem.',
  },
  {
    name: 'Figma & Prototyping',
    percentage: 99,
    description: 'I have a strong understanding of Figma and its ecosystem.',
  },
  {
    name: 'React.js & MERN Stack',
    percentage: 98,
    description: 'I have a strong understanding of React and its ecosystem.',
  },
  {
    name: 'Agile Methodologies',
    percentage: 98,
    description:
      'I have a strong understanding of Agile Methodologies and its ecosystem.',
  },
  {
    name: 'Team Leadership',
    percentage: 98,
    description:
      'I have a strong understanding of Leadership and its ecosystem.',
  },
  {
    name: 'Oral/Written Communication',
    percentage: 98,
    description:
      'I have a strong understanding of Communication and its ecosystem.',
  },
  {
    name: 'TypeScript & JavaScript',
    percentage: 98,
    description:
      'I have a strong understanding of TypeScript and its ecosystem.',
  },
  {
    name: 'Adobe Suite & Creative Cloud',
    percentage: 97,
    description:
      'I have a strong understanding of Adobe Suite and its ecosystem.',
  },
  {
    name: 'User Research & Testing',
    percentage: 97,
    description:
      'I have a strong understanding of User Research and its ecosystem.',
  },
  {
    name: 'Project Management',
    percentage: 95,
    description:
      'I have a strong understanding of Project Management and its ecosystem.',
  },
  {
    name: 'Systems Integration',
    percentage: 92,
    description:
      'I have a strong understanding of Systems Integration and its ecosystem.',
  },
  {
    name: 'Microsoft Azure & Cloud',
    percentage: 90,
    description:
      'I have a strong understanding of Microsoft Azure and its ecosystem.',
  },
  {
    name: 'MongoDB & SQL',
    percentage: 87,
    description:
      'I have a strong understanding of MongoDB and SQL and its ecosystem.',
  },
  {
    name: 'Unit Testing & Jest.js',
    percentage: 85,
    description: 'I have a strong understanding of Next.js and its ecosystem.',
  },
  {
    name: 'Docker & Containerization',
    percentage: 82,
    description: 'I have a strong understanding of Docker and its ecosystem.',
  },
];

// Services-specific data
const SERVICES_BULLET_POINTS: IAboutBulletPoint[] = [
  {
    name: 'Web Development',
    description: 'Full-stack web applications using modern technologies',
    route: '/services/development',
  },
  {
    name: 'UI/UX Design',
    description: 'User-centered design solutions for digital products',
    route: '/services/design',
  },
  {
    name: 'Education & Training',
    description: 'Educational workshops and mentoring programs',
    route: '/services/education-training',
  },
  {
    name: 'Personal Training',
    description: 'Tailored fitness programs and coaching',
    route: '/services/personal-training',
  },
  {
    name: 'Consulting',
    description: 'Technical consultation and strategic planning',
    route: '/services/consulting',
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

const CONSULTING_BULLET_POINTS: IAboutBulletPoint[] = [
  {
    name: 'Technical Architecture',
    description: 'System design and technology stack recommendations',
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
    name: 'Digital Transformation',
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
  ABOUT_CONTENT,
  ABOUT_BULLET_POINTS,
  ABOUT_PERCENTAGE_POINTS,
  ABOUT_PROFESSIONAL_SUMMARY,
  SERVICES_BULLET_POINTS,
  PERSONAL_TRAINING_BULLET_POINTS,
  EDUCATION_TRAINING_BULLET_POINTS,
  CONSULTING_BULLET_POINTS,
  DEVELOPMENT_BULLET_POINTS,
  DESIGN_BULLET_POINTS,
};

export default SERVICES_EXPORTS;

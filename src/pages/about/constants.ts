import {
  IAboutContent,
  IAboutPercentagePoint,
  IAboutBulletPoint,
} from './about.types';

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
    name: 'Team-oriented',
    description:
      'thrives in a team environment and values collaboration and communication',
  },
  {
    name: 'Adaptable and Innovative',
    description: 'able to adjust to new challenges and situations',
  },
  {
    name: 'Creative',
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
    name: 'React.js & MERN Stack',
    percentage: 95,
    description: 'I have a strong understanding of React and its ecosystem.',
  },
  {
    name: 'TypeScript & JavaScript',
    percentage: 90,
    description:
      'I have a strong understanding of TypeScript and its ecosystem.',
  },
  {
    name: 'Unit Testing & Jest.js',
    percentage: 80,
    description: 'I have a strong understanding of Next.js and its ecosystem.',
  },
  {
    name: 'Tailwind CSS / SCSS',
    percentage: 95,
    description:
      'I have a strong understanding of Tailwind CSS and its ecosystem.',
  },
  {
    name: 'MongoDB & SQL',
    percentage: 85,
    description:
      'I have a strong understanding of MongoDB and SQL and its ecosystem.',
  },
  {
    name: 'Docker & Containerization',
    percentage: 80,
    description: 'I have a strong understanding of Docker and its ecosystem.',
  },
  {
    name: 'Design Thinking',
    percentage: 90,
    description:
      'I have a strong understanding of Design Thinking and its ecosystem.',
  },
  {
    name: 'Agile Methodologies',
    percentage: 85,
    description:
      'I have a strong understanding of Agile Methodologies and its ecosystem.',
  },
  {
    name: 'Team Leadership',
    percentage: 90,
    description:
      'I have a strong understanding of Leadership and its ecosystem.',
  },
  {
    name: 'Oral/Written Communication',
    percentage: 95,
    description:
      'I have a strong understanding of Communication and its ecosystem.',
  },
  {
    name: 'Problem Solving',
    percentage: 90,
    description:
      'I have a strong understanding of Problem Solving and its ecosystem.',
  },
  {
    name: 'User-focused Design',
    percentage: 90,
    description:
      'I have a strong understanding of Human-Centred Design and its ecosystem.',
  },
  {
    name: 'Adobe Suite & Creative Cloud',
    percentage: 90,
    description:
      'I have a strong understanding of Adobe Suite and its ecosystem.',
  },
  {
    name: 'Figma & Prototyping',
    percentage: 90,
    description: 'I have a strong understanding of Figma and its ecosystem.',
  },
  {
    name: 'Design Thinking ',
    percentage: 90,
    description:
      'I have a strong understanding of Design Thinking and its ecosystem.',
  },
];

const ABOUT_EXPORTS = {
  ABOUT_CONTENT,
  ABOUT_BULLET_POINTS,
  ABOUT_PERCENTAGE_POINTS,
  ABOUT_PROFESSIONAL_SUMMARY,
};
export default ABOUT_EXPORTS;

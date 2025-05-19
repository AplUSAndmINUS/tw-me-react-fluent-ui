import {
  IAboutContent,
  IAboutPercentagePoint,
  IAboutBulletPoint,
} from './about.types';

const ABOUT_CONTENT: IAboutContent[] = [
  {
    title: 'About Me',
    description:
      'I am a software engineer with a passion for building scalable and efficient systems.',
    image: './assets/images/LinkedInTerenceW1024x1536.jpeg',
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
    name: 'Adaptable',
    description: 'able to adjust to new challenges and situations',
  },
  {
    name: 'Detail-oriented',
    description: 'meticulous attention to detail and a commitment to quality',
  },
  {
    name: 'Creative',
    description: 'thrives on creativity and innovation',
  },
];

const ABOUT_PERCENTAGE_POINTS: IAboutPercentagePoint[] = [
  {
    name: 'React.js',
    percentage: 95,
    description: 'I have a strong understanding of React and its ecosystem.',
  },
  {
    name: 'TypeScript',
    percentage: 90,
    description:
      'I have a strong understanding of TypeScript and its ecosystem.',
  },
  {
    name: 'Node.js',
    percentage: 85,
    description: 'I have a strong understanding of Node.js and its ecosystem.',
  },
  {
    name: 'Next.js',
    percentage: 80,
    description: 'I have a strong understanding of Next.js and its ecosystem.',
  },
  {
    name: 'Tailwind CSS & SCSS',
    percentage: 95,
    description:
      'I have a strong understanding of Tailwind CSS and its ecosystem.',
  },
  {
    name: 'MongoDB and SQL',
    percentage: 85,
    description:
      'I have a strong understanding of MongoDB and SQL and its ecosystem.',
  },
  {
    name: 'Docker',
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
    name: 'Leadership',
    percentage: 90,
    description:
      'I have a strong understanding of Leadership and its ecosystem.',
  },
  {
    name: 'Communication',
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
    name: 'Human-Centred Design',
    percentage: 90,
    description:
      'I have a strong understanding of Human-Centred Design and its ecosystem.',
  },
  {
    name: 'Adobe Suite',
    percentage: 90,
    description:
      'I have a strong understanding of Adobe Suite and its ecosystem.',
  },
  {
    name: 'Figma',
    percentage: 90,
    description: 'I have a strong understanding of Figma and its ecosystem.',
  },
  {
    name: 'UX/UI Design',
    percentage: 90,
    description:
      'I have a strong understanding of UX/UI Design and its ecosystem.',
  },
];

const ABOUT_EXPORTS = {
  ABOUT_CONTENT,
  ABOUT_BULLET_POINTS,
  ABOUT_PERCENTAGE_POINTS,
};
export default ABOUT_EXPORTS;

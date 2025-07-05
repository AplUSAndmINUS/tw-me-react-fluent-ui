import { BlogPost } from '../types/model-blogpost.types';

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    name: 'Sample Blog Post',
    author: 'John Doe',
    title: 'My First Blog Post',
    description: 'This is a description of my first blog post.',
    content: 'Here is the content of my first blog post.',
    media:
      'https://aztwwebsitestorage.blob.core.windows.net/mock-blog-images/sample-blog-post.jpg',
    mediaDescription: 'Tech blog concept image',
    metadata: {
      tags: ['blog', 'first', 'technology'],
      views: 100,
      likes: 50,
    },
    comments: [
      {
        user: 'Jane Smith',
        comment: 'Great post!',
        date: new Date('2024-09-04'),
      },
    ],
    datePublished: new Date('2024-09-03'),
    dateModified: new Date('2024-09-03'),
    category: 'Technology',
  },
  {
    id: '2',
    name: 'Blog Post Two',
    author: 'Terence Waters',
    title: 'My Second Blog Post',
    description: 'This is a second description of my second blog post.',
    content: 'Here is the second content of my second blog post.',
    media:
      'https://aztwwebsitestorage.blob.core.windows.net/mock-blog-images/blog-post-two.jpg',
    mediaDescription: 'Abstract thinking concept',
    metadata: {
      tags: ['blog', 'second', 'randomness'],
      views: 250,
      likes: 40,
    },
    comments: [
      {
        user: 'Alice Johnson',
        comment: 'Interesting perspective.',
        date: new Date('2024-08-08'),
      },
    ],
    datePublished: new Date('2024-08-07'),
    dateModified: new Date('2024-08-07'),
    category: 'Random Thoughts',
  },
  {
    id: '3',
    name: 'Number Three Blog Post',
    author: 'Terence Waters',
    title: 'My Third Blog Post',
    description: 'This is a third description of my third blog post.',
    content: 'Here is the third content of my third blog post.',
    media:
      'https://aztwwebsitestorage.blob.core.windows.net/mock-blog-images/number-three-blog.jpg',
    mediaDescription: 'Personal growth concept',
    metadata: {
      tags: ['blog', 'third', 'personal growth'],
      views: 100,
      likes: 5,
    },
    comments: [
      {
        user: 'Bob Brown',
        comment: 'Very inspiring!',
        date: new Date('2024-09-04'),
      },
    ],
    datePublished: new Date('2024-09-03'),
    dateModified: new Date('2024-09-03'),
    category: 'Personal Development',
  },
  {
    id: '4',
    name: 'Blog Post I may want to delete',
    author: 'April May',
    title: 'My First Blog Post',
    description: 'This is a bad description of this blog post.',
    content: 'Here is the content of my blog post.',
    media:
      'https://aztwwebsitestorage.blob.core.windows.net/mock-blog-images/music-blog.jpg',
    mediaDescription: 'Music themed image',
    metadata: {
      tags: ['blog', 'fourth', 'music', 'personal growth'],
      views: 100,
      likes: 27,
    },
    comments: [
      {
        user: 'Chris Green',
        comment: 'Not my favorite.',
        date: new Date('2024-09-04'),
      },
    ],
    datePublished: new Date('2024-09-03'),
    dateModified: new Date('2024-09-03'),
    category: 'Music',
  },
  {
    id: '5',
    name: 'Azure Development Journey',
    author: 'Terence Waters',
    title: "Migrating to Azure Storage: A Developer's Tale",
    description:
      'My experience migrating from Cosmos DB to Azure Storage for a static web app.',
    content:
      'Join me as I share insights from migrating my blog platform from Azure Cosmos DB to Azure Storage. This decision not only improved cost-efficiency but also simplified our data architecture.',
    media:
      'https://aztwwebsitestorage.blob.core.windows.net/mock-blog-images/azure-migration-cover.jpg',
    mediaDescription: 'Azure Storage migration diagram',
    metadata: {
      tags: ['azure', 'cloud', 'development', 'migration'],
      views: 324,
      likes: 89,
    },
    comments: [
      {
        user: 'Cloud Expert',
        comment: 'Great decision! Azure Storage is perfect for static content.',
        date: new Date('2025-05-15'),
      },
      {
        user: 'DevOps Engineer',
        comment: 'Would love to see more details about the migration process.',
        date: new Date('2025-05-16'),
      },
    ],
    datePublished: new Date('2025-05-14'),
    dateModified: new Date('2025-05-16'),
    category: 'Technology',
  },
  {
    id: '6',
    name: 'React and Fluent UI',
    author: 'Terence Waters',
    title: 'Building Modern UIs with React and Fluent UI',
    description:
      'A deep dive into creating beautiful user interfaces using React and Fluent UI.',
    content:
      "Fluent UI has revolutionized how we build React applications. In this post, I'll share best practices, component patterns, and lessons learned from implementing Fluent UI in a large-scale React application.",
    media:
      'https://aztwwebsitestorage.blob.core.windows.net/mock-blog-images/fluent-ui-components.jpg',
    mediaDescription: 'Fluent UI component showcase',
    metadata: {
      tags: ['react', 'fluent-ui', 'frontend', 'ui-design'],
      views: 542,
      likes: 127,
    },
    comments: [
      {
        user: 'UI Designer',
        comment: 'The consistency Fluent UI provides is amazing!',
        date: new Date('2025-03-22'),
      },
      {
        user: 'React Developer',
        comment: 'Great breakdown of component architecture.',
        date: new Date('2025-03-23'),
      },
    ],
    datePublished: new Date('2025-03-20'),
    dateModified: new Date('2025-03-23'),
    category: 'Development',
  },
  {
    id: '7',
    name: 'TypeScript Best Practices',
    author: 'Terence Waters',
    title: 'TypeScript in 2025: Modern Patterns and Practices',
    description:
      'Exploring the latest TypeScript features and best practices for modern web development.',
    content:
      "TypeScript continues to evolve, and in 2025, we're seeing some amazing patterns emerge. Let's explore the latest features, performance optimizations, and how to leverage TypeScript's type system effectively.",
    media:
      'https://aztwwebsitestorage.blob.core.windows.net/mock-blog-images/typescript-patterns.jpg',
    mediaDescription: 'TypeScript code examples and patterns',
    metadata: {
      tags: ['typescript', 'javascript', 'development', 'coding'],
      views: 891,
      likes: 234,
    },
    comments: [
      {
        user: 'Senior Dev',
        comment: 'These patterns have really improved our codebase!',
        date: new Date('2025-04-12'),
      },
      {
        user: 'Tech Lead',
        comment: 'Great article! Implementing these in our next sprint.',
        date: new Date('2025-04-13'),
      },
    ],
    datePublished: new Date('2025-04-10'),
    dateModified: new Date('2025-04-13'),
    category: 'Development',
  },
];

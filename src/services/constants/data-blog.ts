interface BlogPost {
  id: string;
  name: string;
  author: string;
  title: string;
  description: string;
  content: string;
  media: string;
  metadata: {
    tags: string[];
    views: number;
    likes: number;
  };
  datePublished: Date;
  dateModified: Date;
  category: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    name: 'Sample Blog Post',
    author: 'John Doe',
    title: 'My First Blog Post',
    description: 'This is a description of my first blog post.',
    content: 'Here is the content of my first blog post.',
    media: 'image_url_or_media_path',
    metadata: {
      tags: ['blog', 'first', 'technology'],
      views: 100,
      likes: 50,
    },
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
    media: 'image_url_or_media_path',
    metadata: {
      tags: ['blog', 'second', 'randomness'],
      views: 250,
      likes: 40,
    },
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
    media: 'image_url_or_media_path',
    metadata: {
      tags: ['blog', 'third', 'personal growth'],
      views: 100,
      likes: 5,
    },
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
    media: 'image_url_or_media_path',
    metadata: {
      tags: ['blog', 'fourth', 'music', 'personal growth'],
      views: 100,
      likes: 27,
    },
    datePublished: new Date('2024-09-03'),
    dateModified: new Date('2024-09-03'),
    category: 'Music',
  },
  // Add more blog posts as needed
];

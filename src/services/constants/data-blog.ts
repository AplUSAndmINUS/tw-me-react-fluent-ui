import { BlogPost } from '../models/model-blogpost';

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    name: 'Sample Blog Post',
    author: 'John Doe',
    title: 'My First Blog Post',
    description: 'This is a description of my first blog post.',
    content: 'Here is the content of my first blog post.',
    media: 'image_url_or_media_path',
    mediaDescription: 'An image representing the first blog post.',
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
    media: 'image_url_or_media_path',
    mediaDescription: 'An image representing the second blog post.',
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
    media: 'image_url_or_media_path',
    mediaDescription: 'An image representing the third blog post.',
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
    media: 'image_url_or_media_path',
    mediaDescription: 'An image representing the blog post.',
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
  // Add more blog posts as needed
];

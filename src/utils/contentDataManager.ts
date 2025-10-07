/**
 * Content Data Manager
 * Handles switching between real API data and mock data based on feature flags
 */

import React from 'react';
import { ContentItem } from '../pages/unified-content-page/unified-content-page';
import {
  BlogPostDTO,
  BlogPostWithMediaDTO,
  BookDTO,
  BookWithMediaDTO,
  PortfolioPieceDTO,
  PortfolioPieceWithMediaDTO,
  GitHubRepository,
  AuthorDTO,
  AuthorWithMediaDTO,
} from '../api/types';
import { useBlogPostsStore } from '../store/store-specs/blogPostsStore';
import { useBooksStore } from '../store/store-specs/booksStore';
import { usePortfolioPiecesStore } from '../store/store-specs/portfolioPiecesStore';
import { useGitHubStore } from '../store/store-specs/githubStore';
import { GitHubRepository, GitHubActivityGrid } from '../api/types';
import { useAuthorsStore } from '../store/store-specs/authorsStore';
import { faker } from '@faker-js/faker';
import { mockGitHubActivity, mockGitHubRepositories } from '../test/github-integration-test';

// Import debug utilities in development
if (process.env.NODE_ENV === 'development') {
  import('./apiDebug')
    .then((debug) => {
      debug.debugApiConfiguration();
    })
    .catch(console.error);
}

// Feature flags for API integration
export const CONTENT_API_FLAGS = {
  blog: true, // Enable real blog API - we have credentials now!
  books: true, // Enable real books API
  portfolio: true, // Enable real portfolio API
  github: false, // Disabled - GitHub API still returning mock data, will enable when AplUSAndmINUS data is available
  authors: true, // Enable real authors API
  contact: true, // Enable real contact API
  videos: false, // Still use mock data
  music: false, // Still use mock data
  livestreams: false, // Still use mock data
};

// Check if API is available and configured
export const isApiAvailable = (): boolean => {
  try {
    const apiUrl = process.env.REACT_APP_API_BASE_URL;
    const apiKey = process.env.REACT_APP_API_KEY;
    const cdnUrl = process.env.REACT_APP_CDN_BASE_URL;

    const hasApiUrl = !!apiUrl;
    const hasApiKey = !!apiKey;
    const hasCdnUrl = !!cdnUrl;

    // For development, we need to check if the API URLs and keys are real
    // Note: mock-dev-api and mock-tst-api are actually REAL API endpoints (just with "mock" in the name)
    const isRealApiUrl =
      hasApiUrl &&
      (apiUrl.includes('terencewaters.com') ||
        apiUrl.includes('dev-api') ||
        apiUrl.includes('tst-api') ||
        apiUrl.includes('api.')) &&
      !apiUrl.includes('localhost') &&
      !apiUrl.includes('placeholder');

    const isRealApiKey =
      hasApiKey &&
      apiKey !== 'mock-api-key-for-development' &&
      apiKey !== 'test-api-key-12345' &&
      apiKey !== 'your-api-key-here' &&
      !apiKey.includes('placeholder') &&
      !apiKey.includes('your-') &&
      apiKey.length > 20; // Real API keys are typically longer

    const isAvailable =
      hasApiUrl && hasApiKey && hasCdnUrl && isRealApiUrl && isRealApiKey;

    // Debug logging in development
    if (process.env.NODE_ENV === 'development') {
      // console.log('🔍 API Availability Check:', {
      //   hasApiUrl,
      //   hasApiKey,
      //   hasCdnUrl,
      //   isRealApiUrl,
      //   isRealApiKey,
      //   isAvailable,
      //   apiUrl: apiUrl || 'NOT SET',
      //   cdnUrl: cdnUrl || 'NOT SET',
      //   apiKey: apiKey ? `SET (${apiKey.substring(0, 10)}...)` : 'NOT SET',
      //   note: 'mock-dev-api and mock-tst-api are REAL endpoints (just with "mock" in the name)',
      // });
    }

    return isAvailable;
  } catch (error) {
    // console.error('Error checking API availability:', error);
    return false;
  }
};

// Generate mock GitHub activity data
export const generateMockGitHubActivity = (): GitHubActivityGrid => {
  // Return the predefined mock data with some variations
  const weeks = [];
  const today = new Date();
  const startDate = new Date(today);
  startDate.setDate(today.getDate() - (52 * 7)); // Start 52 weeks ago
  
  let totalContributions = 0;
  
  for (let weekIndex = 0; weekIndex < 52; weekIndex++) {
    const weekStart = new Date(startDate);
    weekStart.setDate(startDate.getDate() + (weekIndex * 7));
    
    const days = [];
    for (let dayIndex = 0; dayIndex < 7; dayIndex++) {
      const currentDate = new Date(weekStart);
      currentDate.setDate(weekStart.getDate() + dayIndex);
      
      // Generate realistic contribution patterns (more activity on weekdays)
      const isWeekend = currentDate.getDay() === 0 || currentDate.getDay() === 6;
      const baseChance = isWeekend ? 0.3 : 0.7;
      const hasActivity = Math.random() < baseChance;
      
      let contributionCount = 0;
      if (hasActivity) {
        // Generate between 1-15 contributions, weighted towards lower numbers
        contributionCount = Math.floor(Math.random() * Math.random() * 15) + 1;
      }
      
      totalContributions += contributionCount;
      
      days.push({
        date: currentDate.toISOString().split('T')[0],
        contributionCount,
      });
    }
    
    weeks.push({
      week: weekStart.toISOString().split('T')[0],
      days,
    });
  }
  
  return {
    weeks,
    totalContributions,
  };
};

// Generate mock GitHub repositories
export const generateMockGitHubRepositories = (count: number = 12): GitHubRepository[] => {
  if (count <= mockGitHubRepositories.length) {
    return mockGitHubRepositories.slice(0, count);
  }
  
  // Start with predefined repositories and generate additional ones if needed
  const repositories = [...mockGitHubRepositories];
  const languages = ['TypeScript', 'JavaScript', 'Python', 'Java', 'C#', 'Go', 'Rust', 'PHP', 'Ruby', 'Swift'];
  const topics = [
    'react', 'typescript', 'nodejs', 'api', 'web', 'mobile', 'frontend', 'backend',
    'fullstack', 'database', 'cloud', 'microservices', 'docker', 'kubernetes',
    'machine-learning', 'ai', 'data-science', 'devops', 'automation', 'testing'
  ];
  
  for (let i = mockGitHubRepositories.length; i < count; i++) {
    const language = faker.helpers.arrayElement(languages);
    const repoTopics = faker.helpers.arrayElements(topics, { min: 1, max: 4 });
    const createdDate = faker.date.past({ years: 3 });
    const updatedDate = faker.date.between({ from: createdDate, to: new Date() });
    
    repositories.push({
      id: i + 1,
      githubId: i + 1000,
      name: faker.lorem.slug({ min: 2, max: 4 }),
      fullName: `aplusandminus/${faker.lorem.slug({ min: 2, max: 4 })}`,
      description: faker.lorem.sentence({ min: 6, max: 12 }),
      slug: faker.lorem.slug({ min: 2, max: 4 }),
      url: `https://github.com/aplusandminus/${faker.lorem.slug({ min: 2, max: 4 })}`,
      htmlUrl: `https://github.com/aplusandminus/${faker.lorem.slug({ min: 2, max: 4 })}`,
      cloneUrl: `https://github.com/aplusandminus/${faker.lorem.slug({ min: 2, max: 4 })}.git`,
      stargazersCount: faker.number.int({ min: 0, max: 100 }),
      forksCount: faker.number.int({ min: 0, max: 20 }),
      watchersCount: faker.number.int({ min: 0, max: 50 }),
      size: faker.number.int({ min: 100, max: 10000 }),
      defaultBranch: 'main',
      openIssuesCount: faker.number.int({ min: 0, max: 15 }),
      isPrivate: faker.datatype.boolean({ probability: 0.2 }),
      isFork: faker.datatype.boolean({ probability: 0.1 }),
      isArchived: faker.datatype.boolean({ probability: 0.05 }),
      isDisabled: false,
      pushedAt: updatedDate.toISOString(),
      createdAt: createdDate.toISOString(),
      updatedAt: updatedDate.toISOString(),
      homepage: faker.datatype.boolean({ probability: 0.3 }) ? faker.internet.url() : null,
      language,
      topics: repoTopics,
      visibility: 'public',
      allowForking: true,
      isTemplate: faker.datatype.boolean({ probability: 0.05 }),
      webCommitSignoffRequired: false,
      subscribersCount: faker.number.int({ min: 0, max: 30 }),
      networkCount: faker.number.int({ min: 0, max: 25 }),
      license: faker.helpers.arrayElement([
        { key: 'mit', name: 'MIT License', spdxId: 'MIT' },
        { key: 'apache-2.0', name: 'Apache License 2.0', spdxId: 'Apache-2.0' },
        { key: 'gpl-3.0', name: 'GNU General Public License v3.0', spdxId: 'GPL-3.0' },
        null,
      ]),
      owner: {
        login: 'aplusandminus',
        id: 123,
        avatarUrl: 'https://avatars.githubusercontent.com/u/123?v=4',
        type: 'User' as const,
      },
    });
  }
  
  return repositories;
};
export const convertBlogPostToContentItem = (
  post: BlogPostDTO | BlogPostWithMediaDTO
): ContentItem => {
  // Handle both BlogPostDTO and BlogPostWithMediaDTO
  const blogPost = 'mediaItems' in post ? post : post;
  const mediaItems = 'mediaItems' in post ? post.mediaItems : [];

  // Find featured image
  const featuredImage = mediaItems.find(
    (media) => media.id === blogPost.featuredImageId
  );

  // Generate fallback image if no featured image is available
  // Use first tag as keyword for more relevant image, fallback to category
  let imageUrl = featuredImage?.url;
  if (!imageUrl) {
    // Get a valid keyword or use default as fallback
    let keyword = 'technology'; // Default fallback

    // Try to get first tag if available and not empty
    if (blogPost.tagsList?.length > 0 && blogPost.tagsList[0]?.trim()) {
      keyword = blogPost.tagsList[0];
    }
    // Otherwise try to use category if available and not empty
    else if (blogPost.category?.trim()) {
      keyword = blogPost.category;
    }

    // Set the seed based on keyword for consistent images
    faker.seed(keyword.length * 100 + keyword.charCodeAt(0));
    imageUrl = faker.image.urlPicsumPhotos({
      width: 1200,
      height: 800,
    });
  }

  return {
    id: blogPost.slug,
    title: blogPost.title,
    description: blogPost.description,
    imageUrl,
    imageAlt: featuredImage?.altText || `${blogPost.title} featured image`,
    date: new Date(blogPost.publishDate),
    author: blogPost.authorSlug,
    category: blogPost.category,
    content: blogPost.content,
    // Additional fields from DTO
    status: blogPost.status,
    tags: blogPost.tagsList,
    slug: blogPost.slug,
    lastModified: new Date(blogPost.lastModified),
    isPublished: blogPost.isPublished || blogPost.status === 'Published',
  };
};

// Convert Books DTO to ContentItem format
export const convertBookToContentItem = (
  book: BookDTO | BookWithMediaDTO
): ContentItem => {
  // Handle both BookDTO and BookWithMediaDTO
  const bookData = 'book' in book ? book.book : book;
  const mediaItems = 'mediaItems' in book ? book.mediaItems : [];

  // Find featured image
  const featuredImage = mediaItems.find(
    (media) => media.id === bookData.featuredImageId
  );

  // Generate fallback image if no featured image is available
  // Use first tag as keyword for more relevant image, fallback to category
  let imageUrl = featuredImage?.url;
  if (!imageUrl) {
    // Get a valid keyword or use default as fallback
    let keyword = 'book'; // Default fallback

    // Try to get first tag if available and not empty
    if (bookData.tagsList?.length > 0 && bookData.tagsList[0]?.trim()) {
      keyword = bookData.tagsList[0];
    }
    // Otherwise try to use category if available and not empty
    else if (bookData.category?.trim()) {
      keyword = bookData.category;
    }

    // Set the seed based on keyword for consistent images
    faker.seed(keyword.length * 100 + keyword.charCodeAt(0));
    imageUrl = faker.image.urlPicsumPhotos({ width: 1200, height: 1800 });
  }

  return {
    id: bookData.slug,
    title: bookData.title,
    description: bookData.description,
    imageUrl,
    imageAlt: featuredImage?.altText || `${bookData.title} cover`,
    date: new Date(bookData.publishDate),
    author: bookData.authorSlug,
    category: bookData.category,
    content: bookData.content,
    // Additional fields from DTO
    status: bookData.status,
    tags: bookData.tagsList,
    slug: bookData.slug,
    lastModified: new Date(bookData.lastModified),
    isPublished: bookData.status === 'Published',
  };
};

// Convert Portfolio DTO to ContentItem format
export const convertPortfolioToContentItem = (
  portfolio: PortfolioPieceDTO | PortfolioPieceWithMediaDTO
): ContentItem => {
  // Handle both PortfolioPieceDTO and PortfolioPieceWithMediaDTO
  const portfolioData = portfolio;
  const mediaItems = 'mediaItems' in portfolio ? portfolio.mediaItems : [];

  // Find featured image
  const featuredImage = mediaItems.find(
    (media) => media.id === portfolioData.featuredImageId
  );

  // Generate fallback image if no featured image is available
  // Use first tag as keyword for more relevant image, fallback to category
  let imageUrl = featuredImage?.url;
  if (!imageUrl) {
    // Get a valid keyword or use default as fallback
    let keyword = 'development'; // Default fallback

    // Try to get first tag if available and not empty
    if (
      portfolioData.tagsList?.length > 0 &&
      portfolioData.tagsList[0]?.trim()
    ) {
      keyword = portfolioData.tagsList[0];
    }
    // Otherwise try to use category if available and not empty
    else if (portfolioData.category?.trim()) {
      keyword = portfolioData.category;
    }

    // Set the seed based on keyword for consistent images
    faker.seed(keyword.length * 100 + keyword.charCodeAt(0));
    imageUrl = faker.image.urlPicsumPhotos({ width: 1200, height: 800 });
  }

  return {
    id: portfolioData.slug,
    title: portfolioData.title,
    description: portfolioData.description,
    imageUrl,
    imageAlt: featuredImage?.altText || `${portfolioData.title} image`,
    date: new Date(portfolioData.publishDate),
    author: portfolioData.authorSlug,
    category: portfolioData.category,
    content: portfolioData.content,
    // Additional fields from DTO
    status: portfolioData.status,
    tags: portfolioData.tagsList,
    slug: portfolioData.slug,
    lastModified: new Date(portfolioData.lastModified),
    isPublished: portfolioData.status === 'Published',
  };
};

// Convert GitHub Repository to ContentItem format
export const convertGitHubRepoToContentItem = (
  repo: GitHubRepository
): ContentItem => {
  // Generate placeholder image using repository language or first topic as keyword
  let keyword = 'code'; // Default fallback

  // Try to get language if available and not empty
  if (repo.language?.trim()) {
    keyword = repo.language;
  }
  // Otherwise try to get first topic if available and not empty
  else if (repo.topics?.length > 0 && repo.topics[0]?.trim()) {
    keyword = repo.topics[0];
  }

  // Set the seed based on keyword for consistent images
  faker.seed(keyword.length * 100 + keyword.charCodeAt(0));
  const imageUrl = faker.image.urlPicsumPhotos({ width: 1200, height: 800 });

  return {
    id: repo.id.toString(),
    title: repo.name,
    description: repo.description || `${repo.name} - GitHub Repository`,
    imageUrl,
    imageAlt: `${repo.name} repository`,
    date: new Date(repo.updatedAt),
    author: repo.owner.login,
    category: repo.language || 'Other',
    content: repo.description || '',
    // Additional fields from GitHub API
    url: repo.htmlUrl,
    fullName: repo.fullName,
    stargazersCount: repo.stargazersCount,
    forksCount: repo.forksCount,
    language: repo.language,
    topics: repo.topics,
    isPrivate: repo.isPrivate,
    isFork: repo.isFork,
    isArchived: repo.isArchived,
    defaultBranch: repo.defaultBranch,
    slug: repo.name,
    lastModified: new Date(repo.updatedAt),
    isPublished: !repo.isPrivate, // Public repos are "published"
  };
};

// Convert Author DTO to ContentItem format
export const convertAuthorToContentItem = (
  author: AuthorDTO | AuthorWithMediaDTO
): ContentItem => {
  // Handle both AuthorDTO and AuthorWithMediaDTO
  const authorData = author;
  const mediaItems = 'mediaItems' in author ? author.mediaItems : [];

  // Find profile image
  const profileImage =
    mediaItems.find((media) => media.id === authorData.profileImageId) ||
    (authorData.profileImageCdnUrl
      ? {
          url: authorData.profileImageCdnUrl,
          altText: `${authorData.displayName} profile image`,
        }
      : undefined);

  // Generate fallback image if no profile image is available
  let imageUrl = profileImage?.url || authorData.profileImageCdnUrl;
  if (!imageUrl) {
    // Use author name as seed for consistent author images
    let seed = authorData.displayName || authorData.authorSlug || 'author';
    faker.seed(seed.length * 100 + seed.charCodeAt(0));
    imageUrl = faker.image.urlPicsumPhotos({ width: 1200, height: 1200 });
  }

  return {
    id: authorData.authorSlug,
    title: authorData.displayName,
    description:
      authorData.bio || `Author profile for ${authorData.displayName}`,
    imageUrl,
    imageAlt:
      profileImage?.altText || `${authorData.displayName} profile image`,
    date: new Date(), // Authors don't have a publish date, use current date
    author: authorData.authorSlug,
    category: 'Author',
    content: authorData.bio || '',
    // Additional fields from DTO
    email: authorData.email,
    website: authorData.website,
    location: authorData.location,
    slug: authorData.authorSlug,
    firstName: authorData.firstName,
    lastName: authorData.lastName,
    username: authorData.username,
    hasValidProfileImage: authorData.hasValidProfileImage,
    isPublished: true, // Authors are always "published"
  };
};

// Generate mock data (existing function moved here)
export const generateMockContent = (
  contentType: string,
  count: number = 12
): ContentItem[] => {
  return Array.from({ length: count }, (_, index) => {
    const id = `${contentType}-${index + 1}`;

    const baseContent = {
      id,
      date: faker.date.past(),
      author: 'Terence Waters',
    };

    switch (contentType) {
      case 'portfolio':
        return {
          ...baseContent,
          title: `Portfolio Project ${index + 1}`,
          description: `This is a portfolio project showcasing my skills in development and design.`,
          imageUrl: faker.image.urlPicsumPhotos({ width: 1200, height: 800 }),
          imageAlt: `Portfolio Project ${index + 1} Image`,
          category: faker.helpers.arrayElement([
            'Web Development',
            'Mobile App',
            'Design',
            'Full-Stack',
          ]),
        };

      case 'books':
        return {
          ...baseContent,
          title: `Book Title ${index + 1}`,
          description: `An engaging book about various topics and insights.`,
          imageUrl: faker.image.urlPicsumPhotos({ width: 1200, height: 1800 }),
          imageAlt: `Book ${index + 1} Cover`,
          category: faker.helpers.arrayElement([
            'Fiction',
            'Non-Fiction',
            'Technical',
            'Biography',
          ]),
        };

      case 'videos':
        return {
          ...baseContent,
          title: `Video Content ${index + 1}`,
          description: `An informative video covering interesting topics.`,
          imageUrl: faker.image.urlPicsumPhotos({ width: 1920, height: 1080 }),
          imageAlt: `Video ${index + 1} Thumbnail`,
          category: faker.helpers.arrayElement([
            'Tutorial',
            'Vlog',
            'Review',
            'Documentary',
          ]),
        };

      case 'music':
        return {
          ...baseContent,
          title: `Music Track ${index + 1}`,
          description: `A musical composition with unique style and creativity.`,
          imageUrl: faker.image.urlPicsumPhotos({ width: 1200, height: 1200 }),
          imageAlt: `Music Track ${index + 1} Cover`,
          category: faker.helpers.arrayElement([
            'Electronic',
            'Acoustic',
            'Jazz',
            'Classical',
          ]),
        };

      case 'livestreams':
        return {
          ...baseContent,
          title: `Livestream ${index + 1}`,
          description: `A live streaming session covering various topics and interactions.`,
          imageUrl: faker.image.urlPicsumPhotos({ width: 1920, height: 1080 }),
          imageAlt: `Livestream ${index + 1} Thumbnail`,
          category: faker.helpers.arrayElement([
            'Live Coding',
            'Q&A',
            'Tutorial',
            'Discussion',
          ]),
        };

      case 'github':
        // Generate more realistic GitHub repository names and descriptions
        const techWords = [
          'react',
          'node',
          'vue',
          'angular',
          'typescript',
          'python',
          'java',
          'kotlin',
          'swift',
          'go',
        ];
        const projectTypes = [
          'cli',
          'api',
          'app',
          'lib',
          'tool',
          'framework',
          'bot',
          'server',
        ];
        const randomTech = faker.helpers.arrayElement(techWords);
        const randomType = faker.helpers.arrayElement(projectTypes);
        const repoName = `${randomTech}-${randomType}`;

        return {
          ...baseContent,
          title: repoName,
          description: `A ${randomTech} ${randomType} for ${faker.company.buzzVerb()}ing ${faker.company.buzzNoun()} with modern development practices.`,
          imageUrl: faker.image.urlPicsumPhotos({ width: 1200, height: 800 }),
          imageAlt: `${repoName} repository preview`,
          category: faker.helpers.arrayElement([
            'TypeScript',
            'JavaScript',
            'Python',
            'Java',
            'Go',
            'Kotlin',
          ]),
        };

      default: // 'blog' and others
        return {
          ...baseContent,
          title: `${contentType.charAt(0).toUpperCase() + contentType.slice(1)} Post ${index + 1}`,
          description: `This is a ${contentType} post with interesting content and insights.`,
          imageUrl: faker.image.urlPicsumPhotos({ width: 1200, height: 800 }),
          imageAlt: `${contentType} Post ${index + 1} Image`,
          category: faker.helpers.arrayElement([
            'Technology',
            'Personal',
            'Tutorial',
            'News',
          ]),
        };
    }
  });
};

// Hook to get content data based on feature flags
export const useContentData = (contentType: string) => {
  const blogPostsStore = useBlogPostsStore();
  const booksStore = useBooksStore();
  const portfolioStore = usePortfolioPiecesStore();
  const githubStore = useGitHubStore();
  const authorsStore = useAuthorsStore();

  // Memoize the configuration to prevent unnecessary re-renders
  const config = React.useMemo(() => {
    const isContentTypeEnabled =
      CONTENT_API_FLAGS[contentType as keyof typeof CONTENT_API_FLAGS];
    const isApiConfigured = isApiAvailable();
    const shouldUseApi = isContentTypeEnabled && isApiConfigured;

    return { isContentTypeEnabled, isApiConfigured, shouldUseApi };
  }, [contentType]);

  // Debug logging - only log when values actually change
  React.useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      // console.log(`🔍 Content Data Manager - ${contentType}:`, {
      //   ...config,
      //   contentType,
      //   status: config.shouldUseApi
      //     ? '🌐 Using real API data'
      //     : '📋 Using mock data (API not configured or disabled)',
      // });
    }
  }, [contentType, config]);

  const loadContent = React.useCallback(
    async (params?: any) => {
      if (!config.shouldUseApi) {
        // console.log(
        //   `📋 Using mock data for ${contentType} (API not available or not enabled)`
        // );
        return generateMockContent(contentType);
      }

      // console.log(`🌐 Loading real API data for ${contentType}`);
      try {
        switch (contentType) {
          case 'blog':
            const blogParams = {
              status: 'Published',
              page: 1,
              pageSize: 12,
              includeMedia: true,
              ...params,
            };
            // console.log('🔄 Fetching blog posts with params:', blogParams);
            await blogPostsStore.fetchBlogPosts(blogParams);
            const blogPosts = blogPostsStore.getPublishedBlogPosts();
            // console.log('✅ Blog posts fetched:', blogPosts.length, 'posts');
            return blogPosts.map(convertBlogPostToContentItem);

          case 'books':
            await booksStore.fetchBooks({
              status: 'Published',
              page: 1,
              pageSize: 12,
              includeMedia: true,
              ...params,
            });
            return booksStore.getPublishedBooks().map(convertBookToContentItem);

          case 'portfolio':
            await portfolioStore.fetchPortfolioPieces({
              status: 'Published',
              page: 1,
              pageSize: 12,
              includeMedia: true,
              ...params,
            });
            return portfolioStore
              .getPublishedPortfolioPieces()
              .map(convertPortfolioToContentItem);

          case 'github':
            const githubParams = {
              page: 1,
              pageSize: 12,
              type: 'public' as const,
              sort: 'updated' as const,
              direction: 'desc' as const,
              includeArchived: false,
              includeForks: true,
              ...params,
            };
            // console.log('🔄 Fetching GitHub repositories with params:', githubParams);
            await githubStore.fetchRepositories(githubParams);
            const repositories = githubStore.getPublicRepositories();
            // console.log('✅ GitHub repositories fetched:', repositories.length, 'repos');
            return repositories.map(convertGitHubRepoToContentItem);
            // console.log('🔄 Fetching GitHub repositories');
            await githubStore.fetchRepositories({
              type: 'public',
              includeArchived: false,
              includeForks: true,
              page: 1,
              pageSize: 12,
              ...params,
            });
            const repos = githubStore.getAllRepositories();
            // console.log('✅ GitHub repositories fetched:', repos.length, 'repos');
            return repos.map(convertGitHubRepoToContentItem);

          case 'authors':
            await authorsStore.fetchAuthors({
              page: 1,
              pageSize: 12,
              includeMedia: true,
              ...params,
            });
            return authorsStore.getAllAuthors().map(convertAuthorToContentItem);

          default:
            return generateMockContent(contentType);
        }
      } catch (error) {
        // console.warn(
        //   `⚠️ Failed to load ${contentType} from API, falling back to mock data:`,
        //   error
        // );
        return generateMockContent(contentType);
      }
    },
    [
      contentType,
      config.shouldUseApi,
      blogPostsStore,
      booksStore,
      portfolioStore,
      githubStore,
      authorsStore,
    ]
  );

  const loadSingleContent = React.useCallback(
    async (id: string) => {
      if (!config.shouldUseApi) {
        const mockData = generateMockContent(contentType);
        return mockData.find((item) => item.id === id) || null;
      }

      try {
        switch (contentType) {
          case 'blog':
            // console.log(`🔄 Fetching single blog post: ${id}`);
            await blogPostsStore.fetchBlogPost(id, true);
            const blogPost = blogPostsStore.getBlogPost(id);
            // console.log(
            //   '✅ Blog post fetched:',
            //   blogPost ? 'found' : 'not found'
            // );
            return blogPost ? convertBlogPostToContentItem(blogPost) : null;

          case 'books':
            await booksStore.fetchBook(id, true);
            const book = booksStore.getBook(id);
            return book ? convertBookToContentItem(book) : null;

          case 'portfolio':
            await portfolioStore.fetchPortfolioPiece(id, true);
            const portfolioPiece = portfolioStore.getPortfolioPiece(id);
            return portfolioPiece
              ? convertPortfolioToContentItem(portfolioPiece)
              : null;

          case 'github':
            // For GitHub, we fetch all repositories and find the one with matching ID
            // This is because GitHub API typically doesn't have single repo endpoint
            const repoId = parseInt(id, 10);
            if (isNaN(repoId)) {
              return null;
            }
            
            const repository = githubStore.getRepository(repoId);
            if (repository) {
              return convertGitHubRepoToContentItem(repository);
            }
            
            // If not in cache, fetch all repositories first
            await githubStore.fetchRepositories();
            const foundRepository = githubStore.getRepository(repoId);
            return foundRepository ? convertGitHubRepoToContentItem(foundRepository) : null;
            // For GitHub, we need to fetch from the list since there's no single repo endpoint
            await githubStore.fetchRepositories();
            const repo = githubStore.getRepository(parseInt(id));
            return repo ? convertGitHubRepoToContentItem(repo) : null;

          case 'authors':
            await authorsStore.fetchAuthor(id, true);
            const author = authorsStore.getAuthor(id);
            return author ? convertAuthorToContentItem(author) : null;

          default:
            const mockData = generateMockContent(contentType);
            return mockData.find((item) => item.id === id) || null;
        }
      } catch (error) {
        // console.warn(
        //   `⚠️ Failed to load ${contentType} item ${id} from API, falling back to mock data:`,
        //   error
        // );
        const mockData = generateMockContent(contentType);
        return mockData.find((item) => item.id === id) || null;
      }
    },
    [
      contentType,
      config.shouldUseApi,
      blogPostsStore,
      booksStore,
      portfolioStore,
      githubStore,
      authorsStore,
    ]
  );

  const getLoadingState = React.useCallback(() => {
    if (!config.shouldUseApi) return false;

    switch (contentType) {
      case 'blog':
        return blogPostsStore.isLoadingList;
      case 'books':
        return booksStore.isLoadingList;
      case 'portfolio':
        return portfolioStore.isLoadingList;
      case 'github':
        return githubStore.isLoadingList;
      case 'authors':
        return authorsStore.isLoadingList;
      default:
        return false;
    }
  }, [
    contentType,
    config.shouldUseApi,
    blogPostsStore,
    booksStore,
    portfolioStore,
    githubStore,
    authorsStore,
  ]);

  const getErrorState = React.useCallback(() => {
    if (!config.shouldUseApi) return null;

    switch (contentType) {
      case 'blog':
        return blogPostsStore.error;
      case 'books':
        return booksStore.error;
      case 'portfolio':
        return portfolioStore.error;
      case 'github':
        return githubStore.error;
      case 'authors':
        return authorsStore.error;
      default:
        return null;
    }
  }, [
    contentType,
    config.shouldUseApi,
    blogPostsStore,
    booksStore,
    portfolioStore,
    githubStore,
    authorsStore,
  ]);

  return {
    loadContent,
    loadSingleContent,
    isLoading: getLoadingState(),
    error: getErrorState(),
    isUsingApi: config.shouldUseApi,
  };
};

// GitHub-specific data hooks for easy access to mock/real data
export const useGitHubData = () => {
  const githubStore = useGitHubStore();
  const shouldUseApi = CONTENT_API_FLAGS.github && isApiAvailable();

  const getRepositories = React.useCallback(async (count: number = 12): Promise<GitHubRepository[]> => {
    if (!shouldUseApi) {
      return generateMockGitHubRepositories(count);
    }

    try {
      await githubStore.fetchRepositories({
        page: 1,
        pageSize: count,
        type: 'public',
        sort: 'updated',
        direction: 'desc',
        includeArchived: false,
        includeForks: true,
      });
      return githubStore.getPublicRepositories();
    } catch (error) {
      console.warn('Failed to load GitHub repositories from API, falling back to mock data:', error);
      return generateMockGitHubRepositories(count);
    }
  }, [shouldUseApi, githubStore]);

  const getActivity = React.useCallback(async (): Promise<GitHubActivityGrid> => {
    if (!shouldUseApi) {
      return generateMockGitHubActivity();
    }

    try {
      await githubStore.fetchActivityGrid();
      return githubStore.activityGrid || generateMockGitHubActivity();
    } catch (error) {
      console.warn('Failed to load GitHub activity from API, falling back to mock data:', error);
      return generateMockGitHubActivity();
    }
  }, [shouldUseApi, githubStore]);

  return {
    getRepositories,
    getActivity,
    isUsingApi: shouldUseApi,
    isLoading: githubStore.isLoadingList || githubStore.isLoadingActivity,
    error: githubStore.error || githubStore.activityError,
  };
};

// Placeholder converters for when we enable other APIs
const convertPortfolioToContentItem = (portfolio: any): ContentItem => {
  return {
    id: portfolio.id?.toString() || 'unknown',
    title: portfolio.title || 'Untitled',
    description: portfolio.description || '',
    imageUrl: portfolio.imageUrl || '',
    imageAlt: portfolio.imageAlt || portfolio.title || 'Portfolio item',
    date: portfolio.date ? new Date(portfolio.date) : new Date(),
    author: portfolio.author || '',
    category: portfolio.category || 'Portfolio',
    content: portfolio.content || '',
  };
};
// Additional helper function to get single author (specialized for authors)
export const useAuthorData = () => {
  const authorsStore = useAuthorsStore();

  const loadAuthorBySlug = React.useCallback(
    async (slug: string, includeMedia: boolean = true) => {
      if (!isApiAvailable() || !CONTENT_API_FLAGS.authors) {
        // Return mock author data
        const mockAuthors = generateMockContent('authors');
        return mockAuthors.find((author) => author.id === slug) || null;
      }

      try {
        await authorsStore.fetchAuthor(slug, includeMedia);
        const author = authorsStore.getAuthor(slug);
        return author ? convertAuthorToContentItem(author) : null;
      } catch (error) {
        // console.warn('Failed to load author from API, falling back to mock:', error);
        const mockAuthors = generateMockContent('authors');
        return mockAuthors.find((author) => author.id === slug) || null;
      }
    },
    [authorsStore]
  );

  return {
    loadAuthorBySlug,
    isLoading: authorsStore.isLoading, // Use the existing loading property
    error: authorsStore.error,
    isUsingApi: isApiAvailable() && CONTENT_API_FLAGS.authors,
  };
};

// Convert GitHub Repository to ContentItem format
const convertGitHubRepoToContentItem = (repo: GitHubRepository): ContentItem => {
  return {
    id: repo.id.toString(),
    title: repo.name,
    description: repo.description || 'No description provided',
    imageUrl: repo.owner.avatarUrl,
    imageAlt: `${repo.owner.login} avatar`,
    date: new Date(repo.updatedAt),
    author: repo.owner.login,
    category: repo.language || 'Unknown',
    content: `
      <h3>${repo.name}</h3>
      <p>${repo.description || 'No description provided'}</p>
      <ul>
        <li><strong>Language:</strong> ${repo.language || 'Not specified'}</li>
        <li><strong>Stars:</strong> ${repo.stargazersCount}</li>
        <li><strong>Forks:</strong> ${repo.forksCount}</li>
        <li><strong>Last Updated:</strong> ${new Date(repo.updatedAt).toLocaleDateString()}</li>
        <li><strong>Created:</strong> ${new Date(repo.createdAt).toLocaleDateString()}</li>
      </ul>
      <p><a href="${repo.htmlUrl || repo.url}" target="_blank" rel="noopener noreferrer">View on GitHub</a></p>
    `,
    slug: repo.slug || repo.name,
    url: repo.htmlUrl || repo.url,
    cloneUrl: repo.cloneUrl,
    stargazersCount: repo.stargazersCount,
    forksCount: repo.forksCount,
    language: repo.language,
    topics: repo.topics,
    isPrivate: repo.isPrivate,
    isFork: repo.isFork,
    isArchived: repo.isArchived,
  };
};

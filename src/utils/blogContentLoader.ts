/**
 * Blog Content Loader
 * Loads blog content from local Markdown/MDX files alongside Azure Functions
 * This augments Azure Functions data with local Markdown content
 */

import { BlogPostDTO } from '../api/types';
import * as yaml from 'js-yaml';

/**
 * Interface for blog frontmatter metadata
 */
interface BlogFrontmatter {
  title: string;
  slug: string;
  description: string;
  author?: string;
  authorSlug?: string;
  category?: string;
  status?: 'Draft' | 'Published' | 'Archived';
  publishDate?: string;
  lastModified?: string;
  tags?: string[];
  featuredImage?: string;
  featuredMedia?: string;
  featuredVideo?: string;
  readTime?: number;
}

/**
 * Parse frontmatter from markdown content
 * Frontmatter is YAML between --- markers at the start of the file
 *
 * Uses js-yaml library for robust YAML parsing
 */
const parseFrontmatter = (
  content: string
): {
  frontmatter: BlogFrontmatter;
  content: string;
} => {
  // More flexible regex that handles different line endings and spacing
  const frontmatterRegex = /^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n([\s\S]*)$/;
  const match = content.match(frontmatterRegex);

  if (!match) {
    // Try alternative patterns
    const altRegex1 = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/;
    const altRegex2 = /^---\s*([\s\S]*?)\s*---\s*([\s\S]*)$/;

    const altMatch1 = content.match(altRegex1);
    const altMatch2 = content.match(altRegex2);

    if (altMatch1) {
      const [, frontmatterStr, markdownContent] = altMatch1;
      return parseFrontmatterContent(frontmatterStr, markdownContent);
    } else if (altMatch2) {
      const [, frontmatterStr, markdownContent] = altMatch2;
      return parseFrontmatterContent(frontmatterStr, markdownContent);
    } else {
      throw new Error('Invalid markdown format: frontmatter not found');
    }
  }

  const [, frontmatterStr, markdownContent] = match;
  return parseFrontmatterContent(frontmatterStr, markdownContent);
};

/**
 * Parse frontmatter content into structured data using js-yaml
 */
const parseFrontmatterContent = (
  frontmatterStr: string,
  markdownContent: string
): {
  frontmatter: BlogFrontmatter;
  content: string;
} => {
  try {
    // Parse YAML frontmatter using js-yaml library
    const frontmatter = yaml.load(frontmatterStr) as BlogFrontmatter;

    // Validate required fields
    if (!frontmatter.title || !frontmatter.slug || !frontmatter.description) {
      throw new Error(
        'Missing required frontmatter fields: title, slug, or description'
      );
    }

    return {
      frontmatter,
      content: markdownContent.trim(),
    };
  } catch (error) {
    throw new Error(
      `Invalid YAML frontmatter: ${error instanceof Error ? error.message : 'Unknown error'}`
    );
  }
};

/**
 * Convert frontmatter and content to BlogPostDTO
 */
const convertToBlogDTO = (
  frontmatter: BlogFrontmatter,
  content: string
): BlogPostDTO => {
  const now = new Date().toISOString();

  return {
    id: frontmatter.slug,
    partitionKey: 'blog',
    rowKey: frontmatter.slug,
    timestamp: now,
    title: frontmatter.title,
    authorSlug: frontmatter.authorSlug || frontmatter.author || 'terence-waters',
    description: frontmatter.description,
    content: content,
    slug: frontmatter.slug,
    category: frontmatter.category || 'Uncategorized',
    status: frontmatter.status || 'Published',
    featuredImageId: frontmatter.featuredImage,
    featuredMediaId: frontmatter.featuredMedia,
    featuredVideoId: frontmatter.featuredVideo,
    mediaReferencesJson: JSON.stringify([]),
    publishDate: frontmatter.publishDate || now,
    lastModified: frontmatter.lastModified || now,
    tagsList: frontmatter.tags || [],
    isPublished: (frontmatter.status || 'Published') === 'Published',
    readTime: frontmatter.readTime,
  };
};

/**
 * List of blog files to load
 *
 * IMPORTANT: This array must be manually updated when adding new blog files.
 *
 * When adding a new blog post:
 * 1. Create your .md or .mdx file in /public/blog/
 * 2. Add the filename to this array
 * 3. Commit both the file and this change
 */
const BLOG_FILES = [
  'getting-started-with-react.md',
  'typescript-best-practices.md',
  'zustand-state-management.md',
];

/**
 * Load a single blog post from local file
 */
export const loadBlogPost = async (
  slug: string
): Promise<BlogPostDTO | null> => {
  try {
    // Find the file that matches this slug
    const fileName = BLOG_FILES.find((file) => {
      const fileSlug = file.replace(/\.mdx?$/, '');
      return (
        fileSlug === slug || file === `${slug}.md` || file === `${slug}.mdx`
      );
    });

    if (!fileName) {
      return null;
    }

    // Try multiple possible paths (development vs production)
    const possiblePaths = [
      `/blog/${fileName}`,
      `./blog/${fileName}`,
      `${process.env.PUBLIC_URL || ''}/blog/${fileName}`,
    ];

    let fileContent = '';
    let success = false;

    for (const path of possiblePaths) {
      try {
        const response = await fetch(path);

        if (response.ok) {
          fileContent = await response.text();
          success = true;
          break;
        }
      } catch (pathError) {
        continue;
      }
    }

    if (!success) {
      throw new Error(
        `Failed to load blog file: ${fileName} from any path`
      );
    }

    const { frontmatter, content } = parseFrontmatter(fileContent);
    return convertToBlogDTO(frontmatter, content);
  } catch (error) {
    return null;
  }
};

/**
 * Load all blog posts from local files
 */
export const loadAllBlogPosts = async (): Promise<BlogPostDTO[]> => {
  try {
    const posts: BlogPostDTO[] = [];

    // Load all blog files
    for (const fileName of BLOG_FILES) {
      try {
        // Try multiple possible paths (development vs production)
        const possiblePaths = [
          `/blog/${fileName}`,
          `./blog/${fileName}`,
          `${process.env.PUBLIC_URL || ''}/blog/${fileName}`,
        ];

        let fileContent = '';
        let success = false;

        for (const path of possiblePaths) {
          try {
            const response = await fetch(path);

            if (response.ok) {
              fileContent = await response.text();
              success = true;
              break;
            }
          } catch (pathError) {
            continue;
          }
        }

        if (!success) {
          continue;
        }

        const { frontmatter, content } = parseFrontmatter(fileContent);
        const dto = convertToBlogDTO(frontmatter, content);
        posts.push(dto);
      } catch (error) {
        // Continue loading other files
      }
    }

    // Sort by publish date (newest first)
    posts.sort((a, b) => {
      const dateA = new Date(a.publishDate).getTime();
      const dateB = new Date(b.publishDate).getTime();
      return dateB - dateA;
    });

    return posts;
  } catch (error) {
    return [];
  }
};

/**
 * Filter blog posts by status
 */
export const filterBlogPostsByStatus = (
  posts: BlogPostDTO[],
  status: 'Draft' | 'Published' | 'Archived'
): BlogPostDTO[] => {
  return posts.filter((post) => post.status === status);
};

/**
 * Filter blog posts by category
 */
export const filterBlogPostsByCategory = (
  posts: BlogPostDTO[],
  category: string
): BlogPostDTO[] => {
  return posts.filter(
    (post) => post.category.toLowerCase() === category.toLowerCase()
  );
};

/**
 * Filter blog posts by tags
 */
export const filterBlogPostsByTags = (
  posts: BlogPostDTO[],
  tags: string[]
): BlogPostDTO[] => {
  return posts.filter((post) =>
    tags.some((tag) =>
      post.tagsList.some(
        (postTag) => postTag.toLowerCase() === tag.toLowerCase()
      )
    )
  );
};

/**
 * Search blog posts by term
 */
export const searchBlogPosts = (
  posts: BlogPostDTO[],
  searchTerm: string
): BlogPostDTO[] => {
  const term = searchTerm.toLowerCase();
  return posts.filter(
    (post) =>
      post.title.toLowerCase().includes(term) ||
      post.description.toLowerCase().includes(term) ||
      post.content.toLowerCase().includes(term) ||
      post.tagsList.some((tag) => tag.toLowerCase().includes(term))
  );
};

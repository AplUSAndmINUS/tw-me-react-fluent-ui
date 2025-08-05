/**
 * Utilities for handling author information throughout the application
 */

// Type definition for author information
export interface AuthorInfo {
  slug: string;
  displayName: string;
  title?: string;
  avatarUrl?: string;
  bio?: string;
}

// Static author mapping for common authors
// This can be expanded as needed or loaded from configuration
// being used as a stop gap for now until we can update the backend to include displayName
const authorMapping: Record<string, AuthorInfo> = {
  'jane-smith': {
    slug: 'jane-smith',
    displayName: 'Jane Smith',
    title: 'Senior Developer',
    bio: 'Jane is an experienced developer specializing in React and TypeScript.',
  },
  'john-doe': {
    slug: 'john-doe',
    displayName: 'John Doe',
    title: 'UX Designer',
    bio: 'John creates intuitive user experiences for web applications.',
  },
  'terence-waters': {
    slug: 'terence-waters',
    displayName: 'Terence Waters',
    title: 'Lead Developer',
    bio: 'Full-stack developer and solution architect with expertise in cloud technologies.',
  },
  // Examples of complex name formats
  'robert-martin': {
    slug: 'robert-martin',
    displayName: 'Robert "Uncle Bob" Martin',
    title: 'Software Craftsman',
    bio: 'Author of Clean Code and advocate for software craftsmanship.',
  },
  'sarah-jane-smith': {
    slug: 'sarah-jane-smith',
    displayName: 'Sarah Jane Smith',
    title: 'Frontend Engineer',
    bio: 'Specializes in accessible web interfaces and design systems.',
  },
  'van-nguyen': {
    slug: 'van-nguyen',
    displayName: 'Van Nguyen',
    title: 'Backend Developer',
    bio: 'Expert in cloud architecture and distributed systems.',
  },
  'james-o-brien': {
    slug: 'james-o-brien',
    displayName: "James O'Brien",
    title: 'Full Stack Developer',
    bio: 'Experienced in modern web technologies and cloud platforms.',
  },
  'maria-garcia-lopez': {
    slug: 'maria-garcia-lopez',
    displayName: 'Maria Garcia Lopez',
    title: 'DevOps Engineer',
    bio: 'Specializes in CI/CD pipelines and infrastructure automation.',
  },
  'robert-smith-jr': {
    slug: 'robert-smith-jr',
    displayName: 'Robert Smith Jr.',
    title: 'Solution Architect',
    bio: 'Enterprise solution architect with focus on Azure cloud services.',
  },
  // Add more authors as needed
};

/**
 * Get author display information from an author slug
 *
 * @param slug The author slug (kebab-case identifier)
 * @returns Full author information or a formatted display name if not in mapping
 */
export const getAuthorInfo = (slug?: string): AuthorInfo | null => {
  if (!slug) return null;

  // Check if we have this author in our mapping
  if (slug in authorMapping) {
    return authorMapping[slug];
  }

  // For slugs not in our mapping, we need to intelligently format them
  // This handles cases where dashes might be part of a name or separators between names

  // First, check if it's a composite name with known patterns
  // Common patterns that might indicate compound names or special formatting
  const namePatterns = [
    { pattern: /-jr$/, replacement: ' Jr.' },
    { pattern: /-sr$/, replacement: ' Sr.' },
    { pattern: /-iii$/, replacement: ' III' },
    { pattern: /-iv$/, replacement: ' IV' },
    { pattern: /-v$/, replacement: ' V' },
    { pattern: /^van-/, replacement: 'Van ' },
    { pattern: /^von-/, replacement: 'Von ' },
    { pattern: /^de-/, replacement: 'de ' },
    { pattern: /^mc/, replacement: 'Mc' }, // Special case for Mc names
    { pattern: /^o-/, replacement: "O'" }, // For O'Names
    // Add more patterns as needed
  ];

  // Make a copy of the slug to process
  let processedSlug = slug;
  let displayName = '';

  // Apply special name patterns
  for (const { pattern, replacement } of namePatterns) {
    processedSlug = processedSlug.replace(pattern, replacement);
  }

  // Now handle remaining dashes with improved capitalization
  if (processedSlug.includes('-')) {
    displayName = processedSlug
      .split('-')
      .map((part) => {
        // Skip parts that have already been processed into special cases
        if (!part.includes(' ')) {
          return part.charAt(0).toUpperCase() + part.slice(1);
        }
        return part;
      })
      .join(' ');
  } else {
    // If no dashes remain, just capitalize the first letter
    displayName =
      processedSlug.charAt(0).toUpperCase() + processedSlug.slice(1);
  }

  return {
    slug,
    displayName,
  };
};

/**
 * Extract the display name from an author slug
 *
 * @param slug The author slug (kebab-case identifier)
 * @returns Formatted display name or empty string if null
 */
export const getAuthorDisplayName = (slug?: string): string => {
  const author = getAuthorInfo(slug);
  return author?.displayName || '';
};

/**
 * Utility function to normalize author references from different data sources
 *
 * @param post The post or content object which might contain author information
 * @returns The display name of the author
 */
export const resolveAuthorName = (post: any): string => {
  // Check for direct author name properties that are formatted display names
  if (post.displayName) return post.displayName;
  if (post.authorDisplayName) return post.authorDisplayName;

  // Check for authorSlug explicitly defined
  if (post.authorSlug) {
    const authorInfo = getAuthorInfo(post.authorSlug);
    if (authorInfo) return authorInfo.displayName;
  }

  // Check if author field is a slug (contains hyphens, common pattern)
  if (post.author && typeof post.author === 'string') {
    // If it looks like a slug (has dashes and no spaces), treat it as one
    if (post.author.includes('-') && !post.author.includes(' ')) {
      const authorInfo = getAuthorInfo(post.author);
      if (authorInfo) return authorInfo.displayName;
    } else {
      // If it doesn't look like a slug, it's probably already a display name
      return post.author;
    }
  }

  // Default author if nothing else is available
  return 'Terence Waters';
};

/**
 * Debugging utility to test author slug formatting
 * This can be used in development to see how different slugs would be displayed
 *
 * @param slugs Array of author slugs to test
 * @returns Object mapping slugs to their display names
 */
export const testAuthorSlugs = (slugs: string[]): Record<string, string> => {
  const results: Record<string, string> = {};

  for (const slug of slugs) {
    const authorInfo = getAuthorInfo(slug);
    results[slug] = authorInfo?.displayName || 'Unknown';
  }

  return results;
};

/**
 * Debugging utility to check how author resolution works for a given post
 * This helps diagnose issues with author name resolution
 *
 * @param post The post object to test author resolution with
 * @returns Detailed information about how the author name was resolved
 */
export const debugAuthorResolution = (post: any): Record<string, any> => {
  return {
    resolvedName: resolveAuthorName(post),
    postHas: {
      displayName: Boolean(post.displayName),
      authorDisplayName: Boolean(post.authorDisplayName),
      authorSlug: Boolean(post.authorSlug),
      author: Boolean(post.author),
    },
    authorPropertyValue: post.author,
    isAuthorSlugLike:
      typeof post.author === 'string' &&
      post.author.includes('-') &&
      !post.author.includes(' '),
    authorSlugPropertyValue: post.authorSlug,
    authorMappingHasSlug:
      post.author &&
      typeof post.author === 'string' &&
      Object.keys(authorMapping).includes(post.author),
    authorInfoFromAuthorProp: post.author
      ? getAuthorInfo(typeof post.author === 'string' ? post.author : null)
      : null,
  };
};

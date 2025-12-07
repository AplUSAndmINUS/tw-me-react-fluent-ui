/**
 * Portfolio Content Loader
 * Loads portfolio content from local Markdown/MDX files instead of Azure Functions
 * This bypasses the Azure Functions API for portfolio content only
 */

import { PortfolioPieceDTO } from '../api/types';
import * as yaml from 'js-yaml';

/**
 * Interface for portfolio frontmatter metadata
 */
interface PortfolioFrontmatter {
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
}

/**
 * Parse frontmatter from markdown content
 * Frontmatter is YAML between --- markers at the start of the file
 *
 * Uses js-yaml library for robust YAML parsing that handles:
 * - Key-value pairs (strings, numbers, booleans)
 * - Arrays (using dash notation)
 * - Nested objects
 * - Multi-line strings
 * - Quoted strings with special characters
 * - All standard YAML features
 */
const parseFrontmatter = (
  content: string
): {
  frontmatter: PortfolioFrontmatter;
  content: string;
} => {
  // console.log('🔍 Parsing frontmatter from content:', {
  //   length: content.length,
  //   firstChars: content.substring(0, 50),
  //   hasFrontmatterStart: content.startsWith('---'),
  //   preview: content.substring(0, 200),
  // });

  // More flexible regex that handles different line endings and spacing
  const frontmatterRegex = /^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n([\s\S]*)$/;
  const match = content.match(frontmatterRegex);

  // console.log('🔍 Frontmatter regex match:', {
  //   matched: !!match,
  //   matchGroups: match ? match.length : 0,
  // });

  if (!match) {
    // Try alternative patterns
    const altRegex1 = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/;
    const altRegex2 = /^---\s*([\s\S]*?)\s*---\s*([\s\S]*)$/;

    const altMatch1 = content.match(altRegex1);
    const altMatch2 = content.match(altRegex2);

    // console.log('🔍 Alternative regex attempts:', {
    //   altMatch1: !!altMatch1,
    //   altMatch2: !!altMatch2,
    // });

    if (altMatch1) {
      // console.log('✅ Using alternative regex 1');
      const [, frontmatterStr, markdownContent] = altMatch1;
      return parseFrontmatterContent(frontmatterStr, markdownContent);
    } else if (altMatch2) {
      // console.log('✅ Using alternative regex 2');
      const [, frontmatterStr, markdownContent] = altMatch2;
      return parseFrontmatterContent(frontmatterStr, markdownContent);
    } else {
      // console.error(
      //   '❌ No frontmatter pattern matched. Content preview:',
      //   content.substring(0, 500)
      // );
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
  frontmatter: PortfolioFrontmatter;
  content: string;
} => {
  // console.log('🔄 Parsing YAML frontmatter with js-yaml:', {
  //   length: frontmatterStr.length,
  //   preview: frontmatterStr.substring(0, 200),
  // });

  try {
    // Parse YAML frontmatter using js-yaml library
    const frontmatter = yaml.load(frontmatterStr) as PortfolioFrontmatter;

    // console.log('✅ Successfully parsed YAML frontmatter:', frontmatter);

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
    // console.error('❌ Error parsing YAML frontmatter:', error);
    // console.error('YAML content that failed to parse:', frontmatterStr);
    throw new Error(
      `Invalid YAML frontmatter: ${error instanceof Error ? error.message : 'Unknown error'}`
    );
  }
};

/**
 * Convert frontmatter and content to PortfolioPieceDTO
 */
const convertToPortfolioDTO = (
  frontmatter: PortfolioFrontmatter,
  content: string
): PortfolioPieceDTO => {
  const now = new Date().toISOString();

  return {
    id: frontmatter.slug,
    partitionKey: 'portfolio',
    rowKey: frontmatter.slug,
    timestamp: now,
    title: frontmatter.title,
    authorSlug:
      frontmatter.authorSlug || frontmatter.author || 'terence-waters',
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
  };
};

/**
 * List of portfolio files to load
 *
 * IMPORTANT: This array must be manually updated when adding new portfolio files.
 *
 * Future Enhancement Options:
 * 1. Build-time generation: Use a build script to scan /public/portfolio/ and
 *    generate this list automatically during the build process.
 * 2. Runtime discovery: Implement an index.json file in the portfolio directory
 *    that lists all available files.
 * 3. Module bundler: Use webpack's require.context() or similar to auto-discover
 *    files at compile time.
 *
 * For now, when adding a new portfolio item:
 * 1. Create your .md or .mdx file in /public/portfolio/
 * 2. Add the filename to this array
 * 3. Commit both the file and this change
 */
const PORTFOLIO_FILES = [
  'sample-project-1.md',
  'ecommerce-platform.md',
  'mobile-app-project.md',
];

/**
 * Load a single portfolio piece from local file
 */
export const loadPortfolioPiece = async (
  slug: string
): Promise<PortfolioPieceDTO | null> => {
  try {
    // Find the file that matches this slug
    const fileName = PORTFOLIO_FILES.find((file) => {
      const fileSlug = file.replace(/\.mdx?$/, '');
      return (
        fileSlug === slug || file === `${slug}.md` || file === `${slug}.mdx`
      );
    });

    if (!fileName) {
      // console.warn(`Portfolio file not found for slug: ${slug}`);
      // console.warn('Available files:', PORTFOLIO_FILES);
      return null;
    }

    // console.log(`🔄 Attempting to load portfolio file: ${fileName}`);

    // Try multiple possible paths (development vs production)
    const possiblePaths = [
      `/portfolio/${fileName}`,
      `./portfolio/${fileName}`,
      `${process.env.PUBLIC_URL || ''}/portfolio/${fileName}`,
    ];

    let fileContent = '';
    let success = false;

    for (const path of possiblePaths) {
      try {
        // console.log(`📁 Trying path: ${path}`);
        const response = await fetch(path);

        // console.log(`📄 Response for ${path}:`, {
        //   status: response.status,
        //   statusText: response.statusText,
        //   ok: response.ok,
        //   url: response.url,
        // });

        if (response.ok) {
          fileContent = await response.text();
          // console.log(`✅ Successfully loaded from ${path}`);
          success = true;
          break;
        }
      } catch (pathError) {
        // console.log(`❌ Failed to load from ${path}:`, pathError);
        continue;
      }
    }

    if (!success) {
      throw new Error(
        `Failed to load portfolio file: ${fileName} from any path`
      );
    }

    // console.log(`📄 File content loaded:`, {
    //   length: fileContent.length,
    //   preview: fileContent.substring(0, 100) + '...',
    // });

    const { frontmatter, content } = parseFrontmatter(fileContent);
    // console.log(`📋 Parsed frontmatter:`, frontmatter);

    return convertToPortfolioDTO(frontmatter, content);
  } catch (error) {
    // console.error(`❌ Error loading portfolio piece ${slug}:`, error);
    return null;
  }
};

/**
 * Load all portfolio pieces from local files
 */
export const loadAllPortfolioPieces = async (): Promise<
  PortfolioPieceDTO[]
> => {
  // console.log('🔄 Loading portfolio pieces from local files...');
  // console.log('📁 Available portfolio files:', PORTFOLIO_FILES);

  try {
    const pieces: PortfolioPieceDTO[] = [];

    // Load all portfolio files
    for (const fileName of PORTFOLIO_FILES) {
      try {
        // console.log(`📄 Fetching portfolio file: ${fileName}`);

        // Try multiple possible paths (development vs production)
        const possiblePaths = [
          `/portfolio/${fileName}`,
          `./portfolio/${fileName}`,
          `${process.env.PUBLIC_URL || ''}/portfolio/${fileName}`,
        ];

        let fileContent = '';
        let success = false;

        for (const path of possiblePaths) {
          try {
            // console.log(`📁 Trying path: ${path}`);
            const response = await fetch(path);

            // console.log(`📄 Response for ${path}:`, {
            //   status: response.status,
            //   statusText: response.statusText,
            //   ok: response.ok,
            //   url: response.url,
            // });

            if (response.ok) {
              fileContent = await response.text();
              // console.log(`✅ Successfully loaded ${fileName} from ${path}`);
              success = true;
              break;
            }
          } catch (pathError) {
            // console.log(
            //   `❌ Failed to load ${fileName} from ${path}:`,
            //   pathError
            // );
            continue;
          }
        }

        if (!success) {
          // console.warn(
          //   `❌ Failed to load portfolio file: ${fileName} from any path`
          // );
          continue;
        }

        // console.log(`✅ Loaded content for ${fileName}:`, {
        //   length: fileContent.length,
        //   preview: fileContent.substring(0, 200) + '...',
        // });

        const { frontmatter, content } = parseFrontmatter(fileContent);
        // console.log(`📋 Parsed frontmatter for ${fileName}:`, frontmatter);

        const dto = convertToPortfolioDTO(frontmatter, content);
        // console.log(`🔄 Converted to DTO for ${fileName}:`, {
        //   id: dto.id,
        //   title: dto.title,
        //   status: dto.status,
        //   publishDate: dto.publishDate,
        // });

        pieces.push(dto);
      } catch (error) {
        // console.error(`❌ Error loading portfolio file ${fileName}:`, error);
        // Continue loading other files
      }
    }

    // console.log(`✅ Total portfolio pieces loaded: ${pieces.length}`);

    // Sort by publish date (newest first)
    pieces.sort((a, b) => {
      const dateA = new Date(a.publishDate).getTime();
      const dateB = new Date(b.publishDate).getTime();
      return dateB - dateA;
    });

    // console.log(
    //   '📊 Sorted portfolio pieces:',
    //   pieces.map((p) => ({
    //     id: p.id,
    //     title: p.title,
    //     publishDate: p.publishDate,
    //   }))
    // );

    return pieces;
  } catch (error) {
    // console.error('❌ Error loading portfolio pieces:', error);
    return [];
  }
};

/**
 * Filter portfolio pieces by status
 */
export const filterPortfolioPiecesByStatus = (
  pieces: PortfolioPieceDTO[],
  status: 'Draft' | 'Published' | 'Archived'
): PortfolioPieceDTO[] => {
  return pieces.filter((piece) => piece.status === status);
};

/**
 * Filter portfolio pieces by category
 */
export const filterPortfolioPiecesByCategory = (
  pieces: PortfolioPieceDTO[],
  category: string
): PortfolioPieceDTO[] => {
  return pieces.filter(
    (piece) => piece.category.toLowerCase() === category.toLowerCase()
  );
};

/**
 * Filter portfolio pieces by tags
 */
export const filterPortfolioPiecesByTags = (
  pieces: PortfolioPieceDTO[],
  tags: string[]
): PortfolioPieceDTO[] => {
  return pieces.filter((piece) =>
    tags.some((tag) =>
      piece.tagsList.some(
        (pieceTag) => pieceTag.toLowerCase() === tag.toLowerCase()
      )
    )
  );
};

/**
 * Search portfolio pieces by term
 */
export const searchPortfolioPieces = (
  pieces: PortfolioPieceDTO[],
  searchTerm: string
): PortfolioPieceDTO[] => {
  const term = searchTerm.toLowerCase();
  return pieces.filter(
    (piece) =>
      piece.title.toLowerCase().includes(term) ||
      piece.description.toLowerCase().includes(term) ||
      piece.content.toLowerCase().includes(term) ||
      piece.tagsList.some((tag) => tag.toLowerCase().includes(term))
  );
};

/**
 * Hook to detect the format of content based on string analysis
 * Detects Markdown, MDX, HTML, or plain text
 */

type ContentFormat = 'markdown' | 'mdx' | 'html' | 'text';

/**
 * Detects the most likely format of a content string
 * @param content - The string content to analyze
 * @returns The detected format ('markdown', 'mdx', 'html', or 'text')
 */
export const useContentFormatDetection = (content: string): ContentFormat => {
  // Helper functions to check different formats
  const containsHtml = (str: string): boolean => {
    // Look for common HTML tags with more specific patterns
    // This pattern matches proper HTML tags like <p>, <div>, <span>, etc.
    const htmlTagRegex =
      /<\/?[a-z][a-z0-9]*(?:\s+[a-z0-9\-_]+(?:=(?:".*?"|'.*?'|[^'">\s]+))?)*\s*\/?>/i;

    // Simple check for multiple HTML tags, which is more likely to be actual HTML content
    const multipleTagsCheck =
      /<\/?[a-z][a-z0-9]*\s*>.*<\/?[a-z][a-z0-9]*\s*>/i.test(str);

    // Check for common HTML elements that often appear in content
    const commonHtmlElements =
      /<(?:p|div|span|h[1-6]|ul|ol|li|a|img|br|hr|table|tr|td|th|strong|em|b|i)\b/i;

    // Look specifically for <p> tags, which are very common in content from rich text editors
    const hasParagraphTags = /<p>.*?<\/p>/i.test(str);

    return (
      (htmlTagRegex.test(str) &&
        (multipleTagsCheck || commonHtmlElements.test(str))) ||
      hasParagraphTags
    );
  };

  const containsMdx = (str: string): boolean => {
    // MDX often contains JSX/component syntax and specific MDX patterns
    const mdxPatterns = [
      // React components (capitalized tags)
      /<[A-Z][a-zA-Z]*((\s+[a-zA-Z]+=".*?"|\s+[a-zA-Z]+=\{.*?\})*)\s*\/?>/,
      
      // Import statements
      /import\s+.*?\s+from\s+['"].*?['"];?/,
      
      // Export statements
      /export\s+(?:default|const|function|class|let|var)\s+/,
      
      // JSX expressions in curly braces
      /\{.*?\}/,
      
      // JSX props with values in curly braces
      /\s+[a-zA-Z]+=\{.*?\}/,
      
      // MDX-specific component usage
      /<(MDX|MDXProvider|MDXContent)\b/,
      
      // Common pattern of markdown with embedded components
      /#{1,6}\s+.*<[A-Z][a-zA-Z]*.*>/
    ];
    
    return mdxPatterns.some(pattern => pattern.test(str));
  };

  const containsMarkdown = (str: string): boolean => {
    // Check for common Markdown syntax with more specific patterns
    const markdownRegex =
      /(?:^|\n)(?:#{1,6}\s|>\s|\*\s|\d+\.\s|```|\*\*|__|!\[.*?\]\(.*?\)|\[.*?\]\(.*?\))/;

    // Also check for markdown formatting patterns with more comprehensive detection
    const markdownPatterns = [
      /\*\*(.*?)\*\*/,     // bold
      /\*(.*?)\*/,         // italic
      /__(.*?)__/,         // underline
      /^>(.*)$/m,          // blockquote
      /^#{1,6}\s+(.*)$/m,  // headers
      /^[-*+]\s+(.*)$/m,   // unordered list
      /^[0-9]+\.\s+(.*)$/m, // ordered list
      /\[([^\]]+)\]\(([^)]+)\)/, // links
      /!\[([^\]]+)\]\(([^)]+)\)/, // images
      /```[a-z]*\n[\s\S]*?\n```/, // code blocks
      /`([^`]+)`/,         // inline code
      /~~(.*?)~~/,         // strikethrough
      /^\s*---\s*$/m,      // horizontal rule
      /\|(.+)\|(.+)\|/     // tables (basic detection)
    ];

    return (
      markdownRegex.test(str) ||
      markdownPatterns.some((pattern) => pattern.test(str))
    );
  };

  // Apply the detection logic
  // First check for Markdown and MDX since that's the most common format from your Azure storage
  if (containsMarkdown(content)) {
    return 'markdown';
  } else if (containsMdx(content)) {
    return 'mdx';
  } else if (containsHtml(content)) {
    return 'html';
  } else {
    return 'text';
  }
};

export default useContentFormatDetection;

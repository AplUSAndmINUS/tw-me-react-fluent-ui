# HOW TO: Add Blog Content Using Markdown Files

## Overview

This guide explains how to add new blog posts using local Markdown files that work alongside Azure Functions.

## Adding a New Blog Post

### Step 1: Create Your Markdown File

Create a new `.md` file in `/public/blog/` with your blog post content:

```markdown
---
title: "Your Blog Post Title"
slug: "your-blog-post-slug"
description: "A brief description of your blog post"
author: "Your Name"
authorSlug: "your-name-slug"
category: "Category Name"
status: "Published"
publishDate: "2024-02-10T00:00:00Z"
lastModified: "2024-02-10T00:00:00Z"
tags:
  - Tag1
  - Tag2
  - Tag3
featuredImage: "/assets/images/your-image.jpg"
readTime: 5
---

# Your Blog Post Title

Your blog content goes here in Markdown format...

## Subheading

More content...
```

### Step 2: Update the Blog Files List

Edit `/src/utils/blogContentLoader.ts` and add your filename to the `BLOG_FILES` array:

```typescript
const BLOG_FILES = [
  'getting-started-with-react.md',
  'typescript-best-practices.md',
  'zustand-state-management.md',
  'your-new-blog-post.md', // Add your file here
];
```

### Step 3: Commit Your Changes

```bash
git add public/blog/your-new-blog-post.md
git add src/utils/blogContentLoader.ts
git commit -m "Add new blog post: Your Blog Post Title"
git push
```

## Frontmatter Fields

### Required Fields

- **title**: The title of your blog post
- **slug**: URL-friendly identifier (lowercase, hyphens only)
- **description**: Brief summary for previews and SEO

### Optional Fields

- **author**: Author's display name (default: from authorSlug)
- **authorSlug**: Author identifier (default: "terence-waters")
- **category**: Content category (default: "Uncategorized")
- **status**: "Draft", "Published", or "Archived" (default: "Published")
- **publishDate**: ISO 8601 date string (default: current date)
- **lastModified**: ISO 8601 date string (default: current date)
- **tags**: Array of tags for categorization
- **featuredImage**: Path to featured image
- **featuredMedia**: ID of featured media item
- **featuredVideo**: ID of featured video
- **readTime**: Estimated reading time in minutes

## Markdown Features

### Headings

```markdown
# Heading 1
## Heading 2
### Heading 3
```

### Code Blocks

```markdown
```typescript
const example = "code block";
```
```

### Lists

```markdown
- Unordered item 1
- Unordered item 2

1. Ordered item 1
2. Ordered item 2
```

### Links and Images

```markdown
[Link text](https://example.com)
![Alt text](/path/to/image.jpg)
```

### Emphasis

```markdown
**bold text**
*italic text*
`inline code`
```

## Best Practices

1. **Use descriptive slugs**: Make them SEO-friendly and readable
2. **Add tags**: Help users find related content
3. **Set readTime**: Give readers an expectation
4. **Include featured images**: Visual appeal matters
5. **Write good descriptions**: They appear in search results and previews
6. **Use proper categories**: Keep content organized
7. **Proofread**: Check for typos and formatting

## Content Guidelines

### Structure

- Start with an introduction
- Use clear headings and subheadings
- Include code examples where relevant
- End with a conclusion or call-to-action

### Style

- Write in a conversational tone
- Use active voice
- Keep paragraphs short and focused
- Include visuals and examples

### SEO

- Use keywords naturally
- Write compelling titles and descriptions
- Include internal and external links
- Optimize images with alt text

## Troubleshooting

### Blog post not appearing

1. Check that the file is in `/public/blog/`
2. Verify the filename is added to `BLOG_FILES` array
3. Ensure frontmatter is valid YAML
4. Check that status is "Published"
5. Clear browser cache

### Formatting issues

1. Validate YAML frontmatter syntax
2. Check for unclosed code blocks
3. Ensure proper Markdown syntax
4. Test locally before deploying

### Images not loading

1. Verify image paths are correct
2. Ensure images exist in the specified location
3. Check image file permissions
4. Use relative paths from the public folder

## Data Sources

Blog posts can come from two sources:

1. **Azure Functions API**: Dynamic content from the database
2. **Local Markdown Files**: Static content from `/public/blog/`

The system automatically merges both sources, so you can have a mix of API-driven and local content.

## Migration from Azure Functions

If you have existing blog posts in Azure Functions and want to convert them to Markdown:

1. Export the post content and metadata
2. Create a new Markdown file with proper frontmatter
3. Add the file to `BLOG_FILES`
4. The local version will be loaded alongside API content

## Future Enhancements

Potential improvements to consider:

- Automatic discovery of blog files (no manual array update)
- MDX support for interactive components
- Image optimization pipeline
- Draft preview functionality
- Scheduled publishing

## Getting Help

For questions or issues:

1. Check this documentation
2. Review existing blog posts as examples
3. Consult the main README.md
4. Contact the development team

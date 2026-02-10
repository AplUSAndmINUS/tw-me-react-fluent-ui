# HOW TO: Add Portfolio Content Using Markdown Files

## Overview

Portfolio items are loaded from local Markdown files in `/public/portfolio/`. This guide explains how to add and manage portfolio content.

## Adding a New Portfolio Item

### Step 1: Create Your Markdown File

Create a new `.md` file in `/public/portfolio/` with your portfolio item:

```markdown
---
title: "Project Title"
slug: "project-slug"
description: "Brief description of the project"
author: "Your Name"
authorSlug: "your-name-slug"
category: "Project Category"
status: "Published"
publishDate: "2024-02-10T00:00:00Z"
lastModified: "2024-02-10T00:00:00Z"
tags:
  - Technology1
  - Technology2
  - Skill
featuredImage: "/assets/images/project-image.jpg"
---

# Project Title

Detailed description of your project...

## Overview

Project overview goes here...

## Technologies Used

- Technology 1
- Technology 2
- Technology 3

## Key Features

### Feature 1
Description...

### Feature 2
Description...

## Results

Project outcomes and achievements...

## Conclusion

Summary and lessons learned...
```

### Step 2: Update the Portfolio Files List

Edit `/src/utils/portfolioContentLoader.ts` and add your filename to the `PORTFOLIO_FILES` array:

```typescript
const PORTFOLIO_FILES = [
  'sample-project-1.md',
  'ecommerce-platform.md',
  'mobile-app-project.md',
  'your-new-project.md', // Add your file here
];
```

### Step 3: Commit Your Changes

```bash
git add public/portfolio/your-new-project.md
git add src/utils/portfolioContentLoader.ts
git commit -m "Add new portfolio item: Project Title"
git push
```

## Frontmatter Fields

### Required Fields

- **title**: The title of your portfolio item
- **slug**: URL-friendly identifier (lowercase, hyphens only)
- **description**: Brief summary of the project

### Optional Fields

- **author**: Author's display name
- **authorSlug**: Author identifier (default: "terence-waters")
- **category**: Project category (default: "Uncategorized")
- **status**: "Draft", "Published", or "Archived" (default: "Published")
- **publishDate**: ISO 8601 date string
- **lastModified**: ISO 8601 date string
- **tags**: Array of technologies/skills used
- **featuredImage**: Path to project screenshot or image
- **featuredMedia**: ID of featured media item
- **featuredVideo**: ID of demo video

## Content Structure

### Recommended Sections

1. **Introduction**: What the project is about
2. **Overview**: Project goals and context
3. **Technologies Used**: List of technologies and tools
4. **Key Features**: Highlight main functionalities
5. **Implementation Details**: Technical approach (optional)
6. **Challenges**: Problems faced and solutions
7. **Results**: Outcomes and achievements
8. **Screenshots**: Visual examples (if applicable)
9. **Conclusion**: Summary and learnings

### Example Structure

```markdown
# Project Name

One-paragraph introduction to grab attention.

## Overview

Detailed description of the project, its purpose, and goals.

## Technologies Used

- React 19
- TypeScript 5.8
- Zustand
- Azure Functions
- PostgreSQL

## Key Features

### User Authentication
Implemented secure authentication using JWT tokens...

### Real-time Updates
Built real-time functionality with WebSockets...

### Responsive Design
Mobile-first approach ensuring great UX across devices...

## Implementation Highlights

```typescript
// Example code snippet
const useAuth = () => {
  const { user, login, logout } = useAuthStore();
  return { user, login, logout };
};
```

## Challenges & Solutions

**Challenge**: Performance issues with large datasets
**Solution**: Implemented virtual scrolling and pagination...

## Results

- Improved load time by 70%
- Increased user engagement by 45%
- Positive user feedback (4.8/5 rating)

## Demo & Links

- [Live Demo](https://example.com)
- [GitHub Repository](https://github.com/user/repo)
- [Documentation](https://docs.example.com)

## Conclusion

This project taught me valuable lessons about...
```

## Best Practices

### Content Quality

1. **Be specific**: Include concrete details and metrics
2. **Show, don't just tell**: Use screenshots and code examples
3. **Highlight impact**: Focus on results and outcomes
4. **Be honest**: Discuss challenges and learnings
5. **Keep it current**: Update projects regularly

### Technical Writing

1. **Use clear language**: Avoid jargon when possible
2. **Format code properly**: Use syntax highlighting
3. **Include context**: Explain why you made certain decisions
4. **Add visuals**: Screenshots, diagrams, or videos
5. **Proofread**: Check for errors and clarity

### SEO & Discoverability

1. **Choose relevant tags**: Use technology and skill keywords
2. **Write compelling descriptions**: Hook readers quickly
3. **Use descriptive titles**: Clear and searchable
4. **Add metadata**: Helps with search and categorization
5. **Link related content**: Connect similar projects

## Adding Media

### Images

Place images in `/public/assets/images/` or a relevant folder:

```markdown
![Project Screenshot](/assets/images/my-project-screenshot.png)
```

### Code Examples

Use fenced code blocks with language specification:

```markdown
```typescript
// Your code here
const example = "TypeScript code";
```
```

### Videos

Reference videos in frontmatter or embed links:

```markdown
featuredVideo: "video-id-or-url"
```

## Categories

Common portfolio categories:

- Web Development
- Mobile App
- Design
- Full-Stack
- Frontend
- Backend
- DevOps
- Data Science
- Machine Learning
- Open Source

## Tags

Useful tags to consider:

**Technologies**: React, TypeScript, Python, Node.js, PostgreSQL, MongoDB

**Skills**: Frontend, Backend, Full-Stack, API Design, Database Design

**Domains**: E-commerce, Healthcare, Finance, Education, Social Media

## Draft vs. Published

- **Draft**: Work in progress, visible only to you
- **Published**: Live and visible to visitors
- **Archived**: Completed but no longer actively showcased

Set the appropriate status in frontmatter:

```yaml
status: "Published"  # or "Draft" or "Archived"
```

## Troubleshooting

### Portfolio item not appearing

1. Verify file is in `/public/portfolio/`
2. Check filename is in `PORTFOLIO_FILES` array
3. Validate YAML frontmatter
4. Ensure status is "Published"
5. Clear browser cache and reload

### Images not displaying

1. Check image path is correct
2. Ensure image exists in specified location
3. Use paths relative to `/public/`
4. Verify image file format (jpg, png, webp, svg)

### Formatting issues

1. Validate YAML syntax (use a YAML validator)
2. Check Markdown syntax
3. Ensure proper code block closures
4. Test locally before deploying

## Migration from Azure Functions

Portfolio already uses local Markdown files exclusively. If you have older content in Azure Functions:

1. Export the data
2. Create Markdown files with proper frontmatter
3. Add to `PORTFOLIO_FILES` array
4. Deploy changes

## Updating Existing Items

To update a portfolio item:

1. Edit the Markdown file directly
2. Update `lastModified` date in frontmatter
3. Commit and deploy changes

Changes take effect immediately after deployment.

## Future Enhancements

Consider these improvements:

- Automatic file discovery
- MDX support for interactive components
- Image gallery component
- Project timeline visualization
- Client testimonials section
- GitHub integration for stats

## Examples

See existing portfolio items for inspiration:

- `/public/portfolio/sample-project-1.md`
- `/public/portfolio/ecommerce-platform.md`
- `/public/portfolio/mobile-app-project.md`

## Getting Help

For assistance:

1. Review existing portfolio items
2. Check this documentation
3. Consult the main README.md
4. Contact the development team

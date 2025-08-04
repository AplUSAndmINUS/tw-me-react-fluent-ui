import React from 'react';
import { ContentView } from '../theme/components/content-view/content-view';
import { Container } from '../theme/layouts/Container';

// Example usage of ContentView with different content formats
export const ContentViewExamples: React.FC = () => {
  // Example data for different content formats
  const textPost = {
    id: '1',
    title: 'Plain Text Example',
    description: 'This is a simple plain text description. It will be rendered as-is without any special formatting.',
    date: new Date('2023-01-01'),
    author: 'Test Author',
  };

  const markdownPost = {
    id: '2',
    title: 'Markdown Content Example',
    description: `# Welcome to My Blog

This is a **markdown** example with various formatting options:

## Features
- **Bold text** and *italic text*
- [Links](https://example.com)
- Code snippets: \`const hello = "world"\`

### Code Block
\`\`\`javascript
function greet(name) {
  return \`Hello, \${name}!\`;
}
\`\`\`

> This is a blockquote with *formatted* text.`,
    date: new Date('2023-02-01'),
    author: 'Markdown Author',
  };

  const htmlPost = {
    id: '3',
    title: 'HTML Content Example',
    description: `
      <h2>HTML Content</h2>
      <p>This content uses <strong>HTML</strong> for formatting.</p>
      <ul>
        <li>HTML lists</li>
        <li><em>Styled text</em></li>
        <li><a href="https://example.com">Links</a></li>
      </ul>
      <blockquote>
        <p>HTML blockquotes with <code>inline code</code></p>
      </blockquote>
    `,
    date: new Date('2023-03-01'),
    author: 'HTML Author',
  };

  const mdxPost = {
    id: '4',
    title: 'MDX Content Example',
    description: `# MDX Content

This is **MDX** content that can include React components and markdown:

## Interactive Features
- Standard markdown formatting
- *Potential* for JSX components (when properly configured)
- All the power of markdown with React

> MDX allows you to use JSX in your markdown content.`,
    date: new Date('2023-04-01'),
    author: 'MDX Author',
  };

  return (
    <Container>
      <h1>ContentView Format Examples</h1>
      
      <h2>Text Format (Default)</h2>
      <ContentView 
        post={textPost} 
        contentType="blog"
        format="text"
      />
      
      <h2>Markdown Format</h2>
      <ContentView 
        post={markdownPost} 
        contentType="blog"
        format="markdown"
      />
      
      <h2>HTML Format</h2>
      <ContentView 
        post={htmlPost} 
        contentType="blog"
        format="html"
      />
      
      <h2>MDX Format</h2>
      <ContentView 
        post={mdxPost} 
        contentType="blog"
        format="mdx"
      />
    </Container>
  );
};

export default ContentViewExamples;
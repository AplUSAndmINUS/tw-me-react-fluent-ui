# ContentView Enhancement

The ContentView component has been enhanced to support multiple content formats: Markdown, MDX, HTML, and plain text.

## Usage

```tsx
import { ContentView } from './theme/components/content-view/content-view';

// Basic usage (backward compatible - defaults to text format)
<ContentView 
  post={post} 
  contentType="blog" 
  allPosts={allPosts}
/>

// With explicit format
<ContentView 
  post={post} 
  contentType="blog" 
  allPosts={allPosts}
  format="markdown" // 'text' | 'markdown' | 'mdx' | 'html'
/>
```

## Supported Formats

### Text (Default)
Plain text content rendered as-is. This is the default format for backward compatibility.

```tsx
const post = {
  description: "This is plain text content that will be rendered without any formatting."
};

<ContentView post={post} format="text" />
// or just
<ContentView post={post} /> // defaults to text
```

### Markdown
Full markdown support using react-markdown.

```tsx
const post = {
  description: `# Heading
  
**Bold text** and *italic text*
- List item 1
- List item 2

[Link text](https://example.com)`
};

<ContentView post={post} format="markdown" />
```

### HTML
Safe HTML rendering using html-react-parser.

```tsx
const post = {
  description: `<h2>HTML Heading</h2>
<p>This is <strong>HTML</strong> content with <em>formatting</em>.</p>
<ul>
  <li>HTML list item</li>
</ul>`
};

<ContentView post={post} format="html" />
```

### MDX
MDX support with potential for JSX components (requires proper MDX configuration).

```tsx
const post = {
  description: `# MDX Content

This **MDX** content supports markdown with JSX capabilities.

> MDX allows you to use JSX in your markdown content.`
};

<ContentView post={post} format="mdx" />
```

## Styling

The component preserves all existing styling and visual layout. The content is rendered within a div with the same styles that were previously applied to the Typography component:

- Line height: 1.6
- Color: theme.palette.neutralPrimary
- Margin: responsive (mobile vs desktop)

## Backward Compatibility

All existing code will continue to work without changes. The component:
- Defaults to 'text' format when no format is specified
- Maintains the same props interface (with optional format prop)
- Preserves all existing styling and behavior

## Example

See `src/examples/ContentViewExamples.tsx` for comprehensive examples of all supported formats.
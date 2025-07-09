# UnifiedContentManager

A reusable content management component that can handle any content type with built-in routing support.

## Features

- **Universal Content Support**: Works with blog posts, portfolio items, books, videos, music, and any custom content type
- **Built-in Routing**: Automatically handles URL navigation and deep linking
- **Flexible Data Sources**: Supports mock data, custom data, and future API integration
- **Responsive Design**: Adapts to different screen sizes and orientations
- **Multiple View Types**: Grid, small-tile, and large-tile layouts
- **Calendar Integration**: Built-in calendar view support
- **Content Filtering**: Integrates with the existing filter toolbar

## Basic Usage

```tsx
import { UnifiedContentManager } from '../unified-content-manager/unified-content-manager';

// Simple usage with mock data
<UnifiedContentManager contentType="blog" />

// With custom posts
<UnifiedContentManager
  contentType="portfolio"
  posts={myPortfolioItems}
/>
```

## Props

| Prop                | Type            | Default     | Description                                                  |
| ------------------- | --------------- | ----------- | ------------------------------------------------------------ |
| `contentType`       | `string`        | required    | Content type identifier ('blog', 'portfolio', 'books', etc.) |
| `posts`             | `ContentItem[]` | `undefined` | Custom content data array                                    |
| `className`         | `string`        | `''`        | Additional CSS class name                                    |
| `showToolbar`       | `boolean`       | `false`     | Whether to show the filter toolbar                           |
| `customDataFetcher` | `function`      | `undefined` | Custom async data fetching function                          |
| `customPostFinder`  | `function`      | `undefined` | Custom function to find posts by ID                          |

## ContentItem Interface

```tsx
interface ContentItem {
  id: string;
  title: string;
  description?: string;
  imageUrl?: string;
  imageAlt?: string;
  date?: Date;
  author?: string;
  category?: string;
  content?: string;
  media?: string;
  [key: string]: any; // Additional properties for different content types
}
```

## Routing Integration

The component automatically handles routing when used with React Router:

1. **List View**: `/content-type` (e.g., `/blog`, `/portfolio`)
2. **Detail View**: `/content-type/item-id` (e.g., `/blog/my-post`, `/portfolio/project-1`)

## Content Type Examples

### Blog

```tsx
<UnifiedContentManager contentType='blog' />
// Generates: Blog Post 1, Blog Post 2, etc.
```

### Portfolio

```tsx
<UnifiedContentManager contentType='portfolio' />
// Generates: Portfolio Project 1, Portfolio Project 2, etc.
```

### Books

```tsx
<UnifiedContentManager contentType='books' />
// Generates: Book Title 1, Book Title 2, etc.
```

### Videos

```tsx
<UnifiedContentManager contentType='videos' />
// Generates: Video Content 1, Video Content 2, etc.
```

### Music

```tsx
<UnifiedContentManager contentType='music' />
// Generates: Music Track 1, Music Track 2, etc.
```

## Custom Data Integration

### Using Real Data

```tsx
const myPosts: ContentItem[] = [
  {
    id: 'post-1',
    title: 'My Real Post',
    description: 'Real content here',
    date: new Date(),
    author: 'Author Name',
  },
];

<UnifiedContentManager contentType='blog' posts={myPosts} />;
```

### Future API Integration

```tsx
const fetchData = async (contentType: string): Promise<ContentItem[]> => {
  const response = await fetch(`/api/${contentType}`);
  return response.json();
};

<UnifiedContentManager contentType='blog' customDataFetcher={fetchData} />;
```

## Page Implementation Example

```tsx
import React from 'react';
import { ImageCard } from '../../theme/components/card/card-image/card-image';
import { FilterToolbar } from '../../theme/components/filter-toolbar/filter-toolbar';
import { UnifiedContentManager } from '../../theme/components/unified-content-manager/unified-content-manager';
import { ViewportGrid } from '../../theme/layouts/ViewportGrid';
import { useIsMobile } from '../../hooks/useMediaQuery';

export const MyContentPage: React.FC = () => {
  const isMobile = useIsMobile();

  return (
    <ViewportGrid
      leftChildren={<ImageCard image='/my-content-image.jpg' />}
      rightChildren={
        <div style={{ width: '100%', maxWidth: isMobile ? '100%' : '62dvw' }}>
          <FilterToolbar />
          <UnifiedContentManager contentType='my-content' />
        </div>
      }
      respectLayoutPreference={true}
    />
  );
};
```

## State Management

The component integrates with the existing `ContentFilterStore` for:

- View type selection (grid, small-tile, large-tile)
- Selected post state
- Calendar visibility
- Navigation state

## Migration from ContentDisplay

To migrate from the old `ContentDisplay` component:

1. Replace imports:

```tsx
// Old
import { ContentDisplay } from '../content-display/content-display';

// New
import { UnifiedContentManager } from '../unified-content-manager/unified-content-manager';
```

2. Update component usage:

```tsx
// Old
<ContentDisplay posts={myPosts} />

// New
<UnifiedContentManager contentType="blog" posts={myPosts} />
```

3. Update routing to use `UnifiedContentRoute` instead of `ContentRouteWrapper`

## Benefits

- **DRY Principle**: One component for all content types
- **Consistent UX**: Same interface and behavior across all content
- **Easy Maintenance**: Updates to one component affect all content types
- **Future-Proof**: Easy to add new content types or modify existing ones
- **Performance**: Built-in optimizations and responsive design

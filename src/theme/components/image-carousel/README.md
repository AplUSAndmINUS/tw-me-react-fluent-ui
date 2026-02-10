# Image Carousel Component

A reusable, accessible image carousel/gallery component for React applications with Fluent UI styling.

## Features

- **Navigation**: Previous/Next buttons with keyboard support (Arrow keys)
- **Thumbnails**: Optional thumbnail strip for quick navigation
- **Indicators**: Dot indicators showing current position
- **Auto-play**: Optional automatic image rotation
- **Responsive**: Mobile-friendly with adaptive controls
- **Accessible**: Full ARIA labels and keyboard navigation
- **Customizable**: Multiple configuration options

## Installation

The component is already included in this project. To use it, simply import:

```typescript
import { ImageCarousel } from './theme/components/image-carousel';
import type { CarouselImage } from './theme/components/image-carousel';
```

## Basic Usage

```typescript
import React from 'react';
import { ImageCarousel, CarouselImage } from './theme/components/image-carousel';

const MyComponent = () => {
  const images: CarouselImage[] = [
    {
      url: '/images/photo1.jpg',
      alt: 'Photo 1',
      caption: 'Beautiful landscape',
      title: 'Mountain View'
    },
    {
      url: '/images/photo2.jpg',
      alt: 'Photo 2',
      caption: 'Sunset at the beach'
    },
    {
      url: '/images/photo3.jpg',
      alt: 'Photo 3'
    }
  ];

  return (
    <ImageCarousel images={images} />
  );
};
```

## Props

### ImageCarouselProps

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `images` | `CarouselImage[]` | required | Array of images to display |
| `autoPlay` | `boolean` | `false` | Enable automatic image rotation |
| `autoPlayInterval` | `number` | `5000` | Auto-play interval in milliseconds |
| `showThumbnails` | `boolean` | `true` | Show thumbnail strip below main image |
| `showNavigation` | `boolean` | `true` | Show previous/next navigation buttons |
| `showIndicators` | `boolean` | `true` | Show dot indicators |
| `className` | `string` | `''` | Additional CSS class name |
| `onImageClick` | `(index: number) => void` | - | Callback when image is clicked |

### CarouselImage

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| `url` | `string` | ✅ | Image URL |
| `alt` | `string` | - | Alt text for accessibility |
| `caption` | `string` | - | Caption displayed over image |
| `title` | `string` | - | Title (used in alt if no alt provided) |

## Advanced Examples

### Auto-play Carousel

```typescript
<ImageCarousel
  images={images}
  autoPlay={true}
  autoPlayInterval={3000}
/>
```

### Minimal Carousel (No Thumbnails or Indicators)

```typescript
<ImageCarousel
  images={images}
  showThumbnails={false}
  showIndicators={false}
  showNavigation={true}
/>
```

### With Click Handler

```typescript
const handleImageClick = (index: number) => {
  console.log(`Clicked image at index ${index}`);
  // Open lightbox, navigate to detail page, etc.
};

<ImageCarousel
  images={images}
  onImageClick={handleImageClick}
/>
```

### Custom Styling

```typescript
<ImageCarousel
  images={images}
  className="my-custom-carousel"
/>
```

Then in your CSS/SCSS:

```scss
.my-custom-carousel {
  max-width: 800px;
  border: 2px solid #ccc;
  border-radius: 12px;
}
```

## Keyboard Controls

- **Arrow Left**: Previous image
- **Arrow Right**: Next image
- **Tab**: Focus on navigation elements
- **Enter/Space**: Activate focused element

## Accessibility

The carousel implements several accessibility features:

- ARIA labels on all interactive elements
- Keyboard navigation support
- Alt text for images
- Focus indicators
- Screen reader friendly

## Responsive Behavior

The carousel adapts to different screen sizes:

- **Desktop**: Full-sized controls and thumbnails
- **Tablet**: Medium-sized controls, smaller thumbnails
- **Mobile**: Compact controls, minimal thumbnails

## Use Cases

### Portfolio Gallery

```typescript
const portfolioImages: CarouselImage[] = [
  {
    url: '/portfolio/project1.jpg',
    alt: 'E-commerce Platform Screenshot',
    caption: 'Modern e-commerce platform with real-time inventory',
    title: 'E-commerce Platform'
  },
  // ... more images
];

<ImageCarousel
  images={portfolioImages}
  showThumbnails={true}
  showIndicators={true}
/>
```

### Product Images

```typescript
const productImages: CarouselImage[] = [
  { url: '/products/shoe-front.jpg', alt: 'Front view' },
  { url: '/products/shoe-side.jpg', alt: 'Side view' },
  { url: '/products/shoe-back.jpg', alt: 'Back view' },
];

<ImageCarousel
  images={productImages}
  showNavigation={true}
  showIndicators={false}
/>
```

### Blog Post Gallery

```typescript
const blogImages: CarouselImage[] = articleImages.map(img => ({
  url: img.src,
  alt: img.description,
  caption: img.caption
}));

<ImageCarousel
  images={blogImages}
  autoPlay={false}
  showThumbnails={true}
/>
```

## Styling

The carousel uses SCSS modules for styling. The main classes are:

- `.carousel`: Main container
- `.carouselContainer`: Image container
- `.mainImage`: The displayed image
- `.navButton`: Navigation buttons
- `.indicator`: Dot indicators
- `.thumbnail`: Thumbnail images
- `.caption`: Image caption overlay

You can override these styles by providing a custom className and targeting the nested elements.

## Performance Considerations

- Images are loaded as needed (browser handles this)
- Auto-play pauses on hover to prevent distraction
- Thumbnails use smaller images when possible
- Smooth CSS transitions for better UX

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Future Enhancements

Potential improvements:

- Lazy loading for images
- Swipe gestures for mobile
- Zoom functionality
- Fullscreen mode
- Video support
- Custom transitions

## Troubleshooting

### Images not displaying

1. Check image URLs are correct and accessible
2. Verify images are in the public folder or properly imported
3. Check browser console for 404 errors

### Auto-play not working

1. Ensure `autoPlay={true}` is set
2. Check `autoPlayInterval` is a positive number
3. Verify there are multiple images (auto-play disabled for single image)

### Styling issues

1. Check SCSS module is properly imported
2. Verify no CSS conflicts with other components
3. Use browser DevTools to inspect styles

## License

Part of the tw-me-react-fluent-ui project.

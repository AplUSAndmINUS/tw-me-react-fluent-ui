# Page Navigation Stepper

A bottom-positioned navigation component that allows users to easily navigate to the next page in the menu sequence.

## Features

- **Bottom Positioning**: Shows at the bottom center of pages when user scrolls near the bottom
- **Smart Detection**: Only displays when user has scrolled to within 150px of the bottom of scrollable content
- **Menu Navigation**: Follows the menu sequence defined in ROUTES constant
- **Fade Animation**: Uses the existing FadeIn component for smooth appearance
- **Accessibility**: Full keyboard navigation and screen reader support
- **Touch Support**: Swipe gestures for mobile navigation
- **Responsive**: Adapts to different screen sizes
- **Theme Support**: Supports light and dark themes

## Usage

The component is automatically integrated into the InitialLayout and will appear on appropriate pages.

```tsx
import PageNavigationStepper from '../components/page-navigation-stepper/page-navigation-stepper';

// Already integrated in InitialLayout.tsx
<PageNavigationStepper />
```

## Excluded Pages

The stepper will NOT appear on:
- `/contact-me` - Contact page
- `/404` - Not found page
- `/onboarding` - Any onboarding pages

## Navigation Logic

1. **Regular Pages**: Follows the menu sequence (home → about → blog → portfolio → services → contact)
2. **Content Pages**: On blog posts, portfolio items, etc., shows navigation to next main menu item
3. **Last Page**: No stepper shown on the last page in sequence

## Interactions

- **Click**: Navigate to next page
- **Scroll Down**: When at bottom, scroll down further to navigate
- **Touch**: Swipe down gesture on mobile
- **Keyboard**: Enter or Space key when focused

## Styling

- Glass morphism effect with backdrop blur
- Semi-transparent background
- Hover and focus states
- Smooth animations (respects reduced motion preferences)
- Centered positioning without absolute layout conflicts

## Implementation Details

- Uses React hooks for scroll detection and navigation logic
- Debounced scroll events for performance
- Proper cleanup of event listeners
- TypeScript support with full type definitions
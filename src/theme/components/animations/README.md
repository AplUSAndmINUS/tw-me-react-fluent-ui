# Animation Components

This folder contains reusable animation components built with Framer Motion for smooth, consistent animations across the application.

## Components

### StaggeredContainer

Automatically applies cascading delays to child components for a "stacking up" effect.

**Props:**

- `stagger`: number (default: 0.1s) - delay between each child
- `initialDelay`: number (default: 0s) - delay before first animation starts
- `className`: string (optional)
- `style`: React.CSSProperties (optional)

**Usage:**

```tsx
import { StaggeredContainer } from '../animations';

<StaggeredContainer stagger={0.1} initialDelay={0.2}>
  <YourCard1 /> {/* appears at 0.2s */}
  <YourCard2 /> {/* appears at 0.3s */}
  <YourCard3 /> {/* appears at 0.4s */}
</StaggeredContainer>;
```

### StaggeredGrid

Combines StaggeredContainer with CSS Grid layout.

**Props:**

- `stagger`: number (default: 0.1s)
- `initialDelay`: number (default: 0s)
- `columns`: number (default: 3)
- `gap`: string (default: '1rem')
- `className`: string (optional)
- `style`: React.CSSProperties (optional)

**Usage:**

```tsx
import { StaggeredGrid } from '../animations';

<StaggeredGrid columns={3} stagger={0.08} gap='1.5rem'>
  <GridCard />
  <GridCard />
  <GridCard />
</StaggeredGrid>;
```

### FadeSlideIn

Fades in element while sliding from a specified direction.

**Props:**

- `direction`: 'right' | 'bottom' | 'left' | 'top' (default: 'right')
- `distance`: number (default: 16px)
- `duration`: number (default: 0.4s)
- `delay`: number (default: 0s)
- `className`: string (optional)

**Usage:**

```tsx
import { FadeSlideIn } from '../animations';

<FadeSlideIn direction='right' distance={16} duration={0.4}>
  <YourComponent />
</FadeSlideIn>;
```

### FadeUp

Fades in element while sliding up from bottom.

**Props:**

- `distance`: number (default: 10px)
- `duration`: number (default: 0.3s)
- `delay`: number (default: 0s)
- `className`: string (optional)

**Usage:**

```tsx
import { FadeUp } from '../animations';

<FadeUp distance={16} duration={0.4}>
  <YourComponent />
</FadeUp>;
```

### FadeIn

Simple fade in animation with no movement.

**Props:**

- `duration`: number (default: 0.3s)
- `delay`: number (default: 0s)
- `className`: string (optional)

**Usage:**

```tsx
import { FadeIn } from '../animations';

<FadeIn duration={0.5}>
  <YourComponent />
</FadeIn>;
```

## Cascading Animation Pattern

For the perfect "stacking up" effect where content appears in sequence:

```tsx
// Blog layout: Image slides in first, then content cascades
<div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
  {/* Image appears immediately */}
  <StaggeredContainer initialDelay={0}>
    <ImageCard orientation='portrait' />
  </StaggeredContainer>

  {/* Content appears after image with staggered delays */}
  <StaggeredContainer initialDelay={0.2} stagger={0.1}>
    <ContentCard /> {/* 0.2s */}
    <ContentCard /> {/* 0.3s */}
    <ContentCard /> {/* 0.4s */}
  </StaggeredContainer>
</div>
```

## Automatic Implementation

These animations are automatically applied to:

### BaseCard

- **Animation**: FadeUp
- **Settings**: 16px distance, 0.4s duration
- **Effect**: Cards fade up from bottom on mount

### ImageCard

- **Animation**: FadeSlideIn from right
- **Settings**: 16px distance, 0.4s duration
- **Effect**: Images slide in from right side on mount

## Demo

Use demo components to see animations in action:

```tsx
import { AnimationDemo, StaggeredDemo, BlogPageExample } from '../animations';

<AnimationDemo />      // Basic animation examples
<StaggeredDemo />      // Staggered animation patterns
<BlogPageExample />    // Real blog layout with cascading
```

## Mobile Responsiveness

The animations automatically adjust for mobile devices:

- Distance values are reduced on smaller screens
- FadeSlideIn uses mobile-optimized directions when appropriate

## Performance

- Built with Framer Motion for optimized performance
- Uses hardware acceleration for smooth animations
- Minimal impact on bundle size
- Animations respect user's motion preferences

## Customization

All animation components accept standard props for customization:

- Adjust timing with `duration` and `delay`
- Control movement with `distance` and `direction`
- Add custom styling with `className`

The components are designed to be composable and reusable across the entire application.

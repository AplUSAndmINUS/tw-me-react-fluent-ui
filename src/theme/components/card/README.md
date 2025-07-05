# Card Components

A comprehensive set of card components built with Fluent UI v8, designed for consistent styling across light and dark themes.

## Components

### BaseCard

The foundation card component with consistent drop shadow and 0px border radius.

```tsx
import { BaseCard } from '@/theme/components/card';

<BaseCard elevation='medium' onClick={handleClick}>
  <div>Your content here</div>
</BaseCard>;
```

### GridCard

Responsive grid cards: 2 columns on mobile, 3 on tablet, 4 on desktop.

```tsx
import { GridCard, GridCardContainer } from '@/theme/components/card';

<GridCardContainer gap='1rem'>
  {items.map((item) => (
    <GridCard
      key={item.id}
      id={item.id}
      title={item.title}
      description={item.description}
      date={item.date}
      imageUrl={item.imageUrl}
      onClick={() => handleClick(item.id)}
    />
  ))}
</GridCardContainer>;
```

### LargeCard

Full-width cards (100% width) with horizontal layout on desktop, vertical on mobile.

```tsx
import { LargeCard, LargeCardContainer } from '@/theme/components/card';

<LargeCardContainer gap='1rem'>
  {items.map((item) => (
    <LargeCard
      key={item.id}
      id={item.id}
      title={item.title}
      description={item.description}
      date={item.date}
      imageUrl={item.imageUrl}
      onClick={() => handleClick(item.id)}
    />
  ))}
</LargeCardContainer>;
```

### SmallCard

Compact cards: 50% width on desktop, full width on mobile.

```tsx
import { SmallCard, SmallCardContainer } from '@/theme/components/card';

<SmallCardContainer gap='1rem'>
  {items.map((item) => (
    <SmallCard
      key={item.id}
      id={item.id}
      title={item.title}
      description={item.description}
      date={item.date}
      imageUrl={item.imageUrl}
      onClick={() => handleClick(item.id)}
    />
  ))}
</SmallCardContainer>;
```

## Props

### Common Props (All Card Types)

- `id: string` - Unique identifier
- `title: string` - Card title
- `description?: string` - Optional description text
- `date?: string | Date` - Optional date
- `imageUrl?: string` - Optional image URL
- `imageAlt?: string` - Optional alt text for image
- `onClick?: () => void` - Optional click handler
- `isLoading?: boolean` - Loading state (default: false)
- `elevation?: 'low' | 'medium' | 'high'` - Shadow elevation (default: 'medium')

### Container Props

- `children: React.ReactNode` - Card components
- `className?: string` - Additional CSS classes
- `gap?: string` - Gap between cards (default: '1rem')

## Features

- **Theme Support**: Automatically adapts to light/dark mode using `useAppTheme`
- **Responsive Design**: Different layouts for mobile, tablet, and desktop
- **Accessibility**: Proper ARIA roles, keyboard navigation, and screen reader support
- **Loading States**: Built-in loading indicators
- **Hard Edges**: 0px border radius for modern, clean appearance
- **Consistent Shadows**: Uses Fluent UI elevation system
- **Hover Effects**: Subtle animations on interaction

## Styling

All cards use:

- 0px border radius (hard edges)
- Fluent UI elevation system for shadows
- Theme-aware colors that adapt to light/dark mode
- Consistent spacing using theme spacing values
- Typography that follows Fluent UI design system

## Usage Examples

### Blog Cards

```tsx
<GridCardContainer>
  {blogPosts.map((post) => (
    <GridCard
      key={post.id}
      id={post.id}
      title={post.title}
      description={post.excerpt}
      date={post.publishedDate}
      imageUrl={post.featuredImage}
      onClick={() => navigateTo(`/blog/${post.slug}`)}
    />
  ))}
</GridCardContainer>
```

### Portfolio Items

```tsx
<LargeCardContainer>
  {portfolioItems.map((item) => (
    <LargeCard
      key={item.id}
      id={item.id}
      title={item.title}
      description={item.description}
      date={item.completedDate}
      imageUrl={item.thumbnail}
      onClick={() => navigateTo(`/portfolio/${item.slug}`)}
    />
  ))}
</LargeCardContainer>
```

### Event Listings

```tsx
<SmallCardContainer>
  {events.map((event) => (
    <SmallCard
      key={event.id}
      id={event.id}
      title={event.name}
      description={event.description}
      date={event.eventDate}
      imageUrl={event.image}
      onClick={() => navigateTo(`/events/${event.id}`)}
    />
  ))}
</SmallCardContainer>
```

### Music Releases

```tsx
<GridCardContainer>
  {musicReleases.map((release) => (
    <GridCard
      key={release.id}
      id={release.id}
      title={release.title}
      description={release.artist}
      date={release.releaseDate}
      imageUrl={release.coverArt}
      onClick={() => navigateTo(`/music/${release.id}`)}
    />
  ))}
</GridCardContainer>
```

## Calendar Integration Ready

These cards are designed to work with calendar layouts and can easily be adapted for date-based views:

```tsx
// Calendar card variant
<GridCard
  id={`calendar-${date}`}
  title={dayNumber}
  description={eventsCount > 0 ? `${eventsCount} events` : undefined}
  date={date}
  onClick={() => showCalendarDay(date)}
  elevation='low'
/>
```

The consistent styling and flexible prop system make these cards perfect for calendar implementations while maintaining design consistency across your application.

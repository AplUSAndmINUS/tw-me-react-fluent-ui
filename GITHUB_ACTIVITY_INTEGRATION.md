# GitHub Activity Integration

This document describes the GitHub Activity integration implemented for the React Fluent UI application.

## Overview

The GitHub Activity integration provides a comprehensive view of GitHub repository activity and contributions, featuring:

- GitHub contribution activity grid (similar to GitHub's native interface)
- Repository listings from the AplUSAndmINUS GitHub profile
- Real-time data fetching from GitHub APIs
- Responsive design using Fluent UI components and theming

## Features

### GitHub Activity Grid
- Visual representation of GitHub contributions over time
- Color-coded contribution levels (0-4 scale)
- Hover tooltips showing contribution counts and dates
- Total contribution statistics
- Responsive grid layout

### Repository Display
- List of public repositories from AplUSAndmINUS
- Repository metadata (language, stars, forks, last updated)
- Direct links to GitHub repositories
- Unified card layout consistent with other content types

## Components

### GitHubActivityGridComponent
**Location**: `src/theme/components/github-activity-grid/github-activity-grid.tsx`

A React component that renders the GitHub contribution activity grid.

**Props:**
- `activityData: GitHubActivityGrid` - The activity data from the GitHub API
- `className?: string` - Optional CSS class name
- `showTitle?: boolean` - Whether to show the title (default: true)
- `showStats?: boolean` - Whether to show statistics (default: true)

**Features:**
- Color-coded contribution levels using theme colors
- Hover interactions with tooltips
- Responsive design
- Accessibility support

### GitHubActivityPage
**Location**: `src/pages/github/github-activity.tsx`

A complete page component that displays both the activity grid and repository listings.

**Features:**
- Fetches GitHub activity data on mount
- Displays repository grid with unified cards
- Navigation buttons
- Error handling and retry functionality
- Loading states

## Routing

### New Routes Added
- `/github/activity` - Displays the GitHub activity page

### Route Structure
```
/github
├── /activity (GitHub Activity Grid + Repositories)
├── /:id (Individual repository detail view)
```

## API Integration

### Content Data Manager
**File**: `src/utils/contentDataManager.ts`

**Changes Made:**
- Enabled GitHub API flag: `github: true`
- Added GitHub store integration
- Created `convertGitHubRepoToContentItem` converter function
- Added GitHub handling in `loadContent` and `loadSingleContent`

### GitHub Store
**File**: `src/store/store-specs/githubStore.ts`

The existing GitHub store provides:
- Repository data management
- Activity grid data management
- Caching and loading states
- Error handling
- Multiple fetch methods for different use cases

## Theming Integration

The components use the existing theming system from `src/theme/theme.ts`:

### Colors Used
- `theme.palette.neutralLighter` - No contributions (level 0)
- `theme.palette.themeLight` - Low contributions (level 1)
- `theme.palette.themeTertiary` - Medium-low contributions (level 2)
- `theme.palette.themeSecondary` - Medium-high contributions (level 3)
- `theme.palette.themePrimary` - High contributions (level 4)

### Responsive Design
- Uses existing breakpoint system
- Responsive grid layouts
- Mobile-first design approach

## Usage Examples

### Accessing GitHub Activity
1. Navigate to `/github` to see repository listings
2. Click "📊 View GitHub Activity Grid" button
3. Or navigate directly to `/github/activity`

### Navigation
- From GitHub activity page: "← Back to GitHub" returns to repository list
- "View on GitHub →" opens the GitHub profile in a new tab
- Individual repository cards link to detailed views

## Configuration

### Environment Variables
The GitHub integration uses the existing API configuration:
- `REACT_APP_API_BASE_URL` - Base URL for the API
- `REACT_APP_API_KEY` - API key for authentication

### API Endpoints Used
- `GET /github/repos` - Fetch repositories
- `GET /github/activity` - Fetch activity grid data

See `FRONTEND_API_MAPPING.md` for complete API documentation.

## Testing

### Manual Testing Steps
1. Navigate to `/github`
2. Verify repositories are displayed
3. Click "View GitHub Activity Grid" button
4. Verify activity grid displays correctly
5. Test repository card clicks
6. Test navigation buttons
7. Test responsive behavior on mobile/tablet

### Error Scenarios
- API failures fall back to mock data
- Loading states are displayed during data fetching
- Retry functionality available on errors

## Future Enhancements

Potential improvements for future development:
- User-specific activity views
- Date range selection for activity grid
- Repository filtering and search
- Integration with GitHub webhooks for real-time updates
- Additional repository metrics and insights

## Technical Details

### Dependencies
- Uses existing Fluent UI components
- Leverages Zustand store for state management
- Built with TypeScript for type safety
- Follows existing code patterns and conventions

### Performance Considerations
- Data caching in GitHub store
- Lazy loading of components
- Optimized re-renders with React.useCallback
- Responsive image loading

## Troubleshooting

### Common Issues
1. **No data displayed**: Check API configuration and network connectivity
2. **Styling issues**: Verify theme integration and CSS class names
3. **Navigation problems**: Check route configuration and component imports

### Debug Information
The components include development logging that can be enabled by uncommenting console.log statements in the code.
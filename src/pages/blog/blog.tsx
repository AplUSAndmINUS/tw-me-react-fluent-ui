import React from 'react';
import { faker } from '@faker-js/faker';

// import { AnimationDemo } from '../../theme/components/animations';
import { ImageCard } from '../../theme/components/card/card-image/card-image';
import { FilterToolbar } from '../../theme/components/filter-toolbar/filter-toolbar';
import { ViewportGrid } from '../../theme/layouts/ViewportGrid';
import { DateHeaderCard } from '../../theme/components/dates/calendar-card';
import { GridCard, LargeCard, SmallCard } from '../../theme/components/card';
import Typography from '../../theme/components/typography/typography';
import Calendar from '../../theme/components/dates/calendar/calendar';
import { LayoutGrid } from '../../theme/layouts/LayoutGrid';
import {
  useDeviceOrientation,
  useIsLargeDesktop,
  useIsMobile,
  useIsTablet,
} from '../../theme/hooks/useMediaQuery';
import { useAppTheme } from '../../theme/hooks/useAppTheme';

export const Blog: React.FC = () => {
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
  const isMobileLandscape = useDeviceOrientation() === 'mobile-landscape';
  const isTabletPortrait = useDeviceOrientation() === 'tablet-portrait';
  const isLargeTabletPortrait = useDeviceOrientation() === 'large-portrait';
  const isLargeScreen = useIsLargeDesktop();
  const isSquare = useDeviceOrientation() === 'square';
  const { theme } = useAppTheme();
  const columnsGrid = isMobile ? 1 : isTablet ? 2 : !isLargeScreen ? 3 : 4;
  const columns =
    isMobile || isTabletPortrait
      ? 1
      : isTablet || isSquare || isMobileLandscape
        ? 2
        : 3;

  return (
    <ViewportGrid
      placeItemsRight='normal'
      leftChildren={<ImageCard />} // blog card goes here, which shouldn't be changed
      rightChildren={
        <div
          style={{
            width: 'auto',
            paddingRight: isLargeTabletPortrait
              ? '2rem'
              // : isTabletPortrait
              //   ? '3rem' TODO: fix the content so that it stretches on tabletPortrait and stays within the grid
                : '0',
          }}
        >
          <FilterToolbar />
          <Calendar />
        </div>
      }
    />
    // <AnimationDemo /> commenting out the AnimationDemo in case I need to see it later
  );
};

export default Blog;

// eslint-disable-next-line no-lone-blocks
{
  /* TODO: Remove when no longer needed
  <DateHeaderCard date={new Date()} format='year' />
          <DateHeaderCard date={new Date()} format='month' />
          <DateHeaderCard date={new Date()} format='full' />
          <div>
            <Typography
              color={theme.palette.themePrimary}
              variant='h3'
              style={{ margin: '20px 0' }}
            >
              Grid View
            </Typography>
            <LayoutGrid columns={columnsGrid} gap='1rem'>
              <GridCard
                id={'blog-posts1'}
                title='Blog Posts'
                description='A collection of recent blog posts.'
                imageUrl={faker.image.avatar()}
                imageAlt='Blog Post Image'
                date={new Date()}
                onClick={() => console.log('Blog Post Clicked')}
              />
              <GridCard
                id={'blog-posts2'}
                title='Blog Posts'
                description='A collection of recent blog posts.'
                imageUrl={faker.image.avatar()}
                imageAlt='Blog Post Image'
                date={new Date()}
                onClick={() => console.log('Blog Post Clicked')}
              />
              <GridCard
                id={'blog-posts3'}
                title='Blog Posts'
                description='A collection of recent blog posts.'
                imageUrl={faker.image.avatar()}
                imageAlt='Blog Post Image'
                date={new Date()}
                onClick={() => console.log('Blog Post Clicked')}
              />
              <GridCard
                id={'blog-posts4'}
                title='Blog Posts'
                description='A collection of recent blog posts.'
                imageUrl={faker.image.avatar()}
                imageAlt='Blog Post Image'
                date={new Date()}
                onClick={() => console.log('Blog Post Clicked')}
              />
            </LayoutGrid>
          </div>
          <div>
            <Typography
              color={theme.palette.themePrimary}
              variant='h3'
              style={{ margin: '20px 0' }}
            >
              large card View
            </Typography>
            <LayoutGrid
              columns={columns}
              gap='1rem'
              style={{ marginBottom: '20px' }}
            >
              <LargeCard
                id={'blog-posts5'}
                title='Blog Posts'
                description='A collection of recent blog posts.'
                imageUrl={faker.image.avatar()}
                imageAlt='Blog Post Image'
                date={new Date()}
                onClick={() => console.log('Blog Post Clicked')}
              />
              <LargeCard
                id={'blog-posts6'}
                title='Blog Posts'
                description='A collection of recent blog posts.'
                imageUrl={faker.image.avatar()}
                imageAlt='Blog Post Image'
                date={new Date()}
                onClick={() => console.log('Blog Post Clicked')}
              />
              <LargeCard
                id={'blog-posts7'}
                title='Blog Posts'
                description='A collection of recent blog posts.'
                imageUrl={faker.image.avatar()}
                imageAlt='Blog Post Image'
                date={new Date()}
                onClick={() => console.log('Blog Post Clicked')}
              />
              <LargeCard
                id={'blog-posts8'}
                title='Blog Posts'
                description='A collection of recent blog posts.'
                imageUrl={faker.image.avatar()}
                imageAlt='Blog Post Image'
                date={new Date()}
                onClick={() => console.log('Blog Post Clicked')}
              />
            </LayoutGrid>
          </div>
          <div>
            <Typography
              color={theme.palette.themePrimary}
              variant='h3'
              style={{ margin: '20px 0' }}
            >
              small card View
            </Typography>
            <LayoutGrid
              columns={columns}
              gap='1rem'
              style={{ marginBottom: '20px' }}
            >
              <SmallCard
                id={'blog-posts9'}
                title='Blog Posts'
                description='A collection of recent blog posts.'
                imageUrl={faker.image.avatar()}
                imageAlt='Blog Post Image'
                date={new Date()}
                onClick={() => console.log('Blog Post Clicked')}
              />
              <SmallCard
                id={'blog-posts10'}
                title='Blog Posts'
                description='A collection of recent blog posts.'
                imageUrl={faker.image.avatar()}
                imageAlt='Blog Post Image'
                date={new Date()}
                onClick={() => console.log('Blog Post Clicked')}
              />
              <SmallCard
                id={'blog-posts11'}
                title='Blog Posts'
                description='A collection of recent blog posts.'
                imageUrl={faker.image.avatar()}
                imageAlt='Blog Post Image'
                date={new Date()}
                onClick={() => console.log('Blog Post Clicked')}
              />
              <SmallCard
                id={'blog-posts12'}
                title='Blog Posts'
                description='A collection of recent blog posts.'
                imageUrl={faker.image.avatar()}
                imageAlt='Blog Post Image'
                date={new Date()}
                onClick={() => console.log('Blog Post Clicked')}
              />
            </LayoutGrid> */
}

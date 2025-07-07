import React from 'react';

// import { AnimationDemo } from '../../theme/components/animations';
import { ImageCard } from '../../theme/components/card/card-image/card-image';
import { FilterToolbar } from '../../theme/components/filter-toolbar/filter-toolbar';
import { ViewportGrid } from '../../theme/layouts/ViewportGrid';
import { DateHeaderCard } from '../../theme/components/dates/calendar-card';
import { GridCard, LargeCard, SmallCard } from '../../theme/components/card';
import Typography from '../../theme/components/typography/typography';

export const Blog: React.FC = () => {
  return (
    <ViewportGrid
      placeItemsRight='normal'
      leftChildren={<ImageCard />} // blog card goes here, which shouldn't be changed
      rightChildren={
        <div>
          <FilterToolbar />
          <DateHeaderCard date={new Date()} format='year' />
          <DateHeaderCard date={new Date()} format='month' />
          <DateHeaderCard date={new Date()} format='full' />
          <div>
            <Typography variant='h3' style={{ margin: '20px 0' }}>
              Grid View
            </Typography>
            <GridCard
              id={'blog-posts1'}
              title='Blog Posts'
              description='A collection of recent blog posts.'
              imageUrl='https://via.placeholder.com/150'
              imageAlt='Blog Post Image'
              onClick={() => console.log('Blog Post Clicked')}
            />
            <GridCard
              id={'blog-posts2'}
              title='Blog Posts'
              description='A collection of recent blog posts.'
              imageUrl='https://via.placeholder.com/150'
              imageAlt='Blog Post Image'
              onClick={() => console.log('Blog Post Clicked')}
            />
            <GridCard
              id={'blog-posts3'}
              title='Blog Posts'
              description='A collection of recent blog posts.'
              imageUrl='https://via.placeholder.com/150'
              imageAlt='Blog Post Image'
              onClick={() => console.log('Blog Post Clicked')}
            />
            <GridCard
              id={'blog-posts4'}
              title='Blog Posts'
              description='A collection of recent blog posts.'
              imageUrl='https://via.placeholder.com/150'
              imageAlt='Blog Post Image'
              onClick={() => console.log('Blog Post Clicked')}
            />
          </div>
          <div>
            <Typography variant='h3' style={{ margin: '20px 0' }}>
              large card View
            </Typography>
            <LargeCard
              id={'blog-posts5'}
              title='Blog Posts'
              description='A collection of recent blog posts.'
              imageUrl='https://via.placeholder.com/150'
              imageAlt='Blog Post Image'
              onClick={() => console.log('Blog Post Clicked')}
            />
            <LargeCard
              id={'blog-posts6'}
              title='Blog Posts'
              description='A collection of recent blog posts.'
              imageUrl='https://via.placeholder.com/150'
              imageAlt='Blog Post Image'
              onClick={() => console.log('Blog Post Clicked')}
            />
            <LargeCard
              id={'blog-posts7'}
              title='Blog Posts'
              description='A collection of recent blog posts.'
              imageUrl='https://via.placeholder.com/150'
              imageAlt='Blog Post Image'
              onClick={() => console.log('Blog Post Clicked')}
            />
            <LargeCard
              id={'blog-posts8'}
              title='Blog Posts'
              description='A collection of recent blog posts.'
              imageUrl='https://via.placeholder.com/150'
              imageAlt='Blog Post Image'
              onClick={() => console.log('Blog Post Clicked')}
            />
          </div>
          <div>
            <Typography variant='h3' style={{ margin: '20px 0' }}>
              small card View
            </Typography>
            <SmallCard
              id={'blog-posts9'}
              title='Blog Posts'
              description='A collection of recent blog posts.'
              imageUrl='https://via.placeholder.com/150'
              imageAlt='Blog Post Image'
              onClick={() => console.log('Blog Post Clicked')}
            />
            <SmallCard
              id={'blog-posts10'}
              title='Blog Posts'
              description='A collection of recent blog posts.'
              imageUrl='https://via.placeholder.com/150'
              imageAlt='Blog Post Image'
              onClick={() => console.log('Blog Post Clicked')}
            />
            <SmallCard
              id={'blog-posts11'}
              title='Blog Posts'
              description='A collection of recent blog posts.'
              imageUrl='https://via.placeholder.com/150'
              imageAlt='Blog Post Image'
              onClick={() => console.log('Blog Post Clicked')}
            />
            <SmallCard
              id={'blog-posts12'}
              title='Blog Posts'
              description='A collection of recent blog posts.'
              imageUrl='https://via.placeholder.com/150'
              imageAlt='Blog Post Image'
              onClick={() => console.log('Blog Post Clicked')}
            />
          </div>
        </div>
      } // Blog content goes here
    />
    // <AnimationDemo /> commenting out the AnimationDemo in case I need to see it later
  );
};

export default Blog;

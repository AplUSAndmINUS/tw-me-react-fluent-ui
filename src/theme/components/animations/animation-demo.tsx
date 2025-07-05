import React from 'react';
import { Text, mergeStyles } from '@fluentui/react';
import { useAppTheme } from '../../hooks/useAppTheme';
import { BaseCard } from '../card/base-card/base-card';
import { ImageCard } from '../card/card-image/card-image';
import { FadeSlideIn, FadeUp, FadeIn } from './fade-animations';

export const AnimationDemo: React.FC = () => {
  const { theme } = useAppTheme();

  const containerClass = mergeStyles({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.l2,
    padding: theme.spacing.l2,
    maxWidth: '800px',
    margin: '0 auto',
  });

  const sectionClass = mergeStyles({
    marginBottom: theme.spacing.l1,
  });

  const titleClass = mergeStyles({
    fontSize: theme.fonts.large.fontSize,
    fontWeight: theme.fonts.large.fontWeight,
    color: theme.palette.neutralPrimary,
    marginBottom: theme.spacing.m,
    textTransform: 'lowercase',
  });

  const gridClass = mergeStyles({
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: theme.spacing.l1,
    marginBottom: theme.spacing.l2,
  });

  const cardContentClass = mergeStyles({
    padding: theme.spacing.l1,
  });

  return (
    <div className={containerClass}>
      {/* Base Cards with Fade Up Animation */}
      <div className={sectionClass}>
        <Text className={titleClass}>base cards (fade up from bottom)</Text>
        <div className={gridClass}>
          <BaseCard onClick={() => console.log('Card 1 clicked')}>
            <div className={cardContentClass}>
              <Text variant='large'>animated card 1</Text>
              <Text>fades up from bottom with 16px distance</Text>
            </div>
          </BaseCard>

          <BaseCard onClick={() => console.log('Card 2 clicked')}>
            <div className={cardContentClass}>
              <Text variant='large'>animated card 2</Text>
              <Text>smooth transition with opacity and transform</Text>
            </div>
          </BaseCard>
        </div>
      </div>

      {/* Image Card with Slide In Animation */}
      <div className={sectionClass}>
        <Text className={titleClass}>image card (slide in from right)</Text>
        <div style={{ maxWidth: '400px', margin: '0 auto' }}>
          <ImageCard
            orientation='landscape'
            imageText='animated image'
            altText='Demo image with slide-in animation'
            image='https://via.placeholder.com/400x250?text=Slide+In+Right'
          />
        </div>
      </div>

      {/* Manual Animation Examples */}
      <div className={sectionClass}>
        <Text className={titleClass}>manual animation examples</Text>

        <div className={gridClass}>
          <FadeSlideIn direction='left' distance={20} duration={0.6}>
            <BaseCard>
              <div className={cardContentClass}>
                <Text variant='large'>slide from left</Text>
                <Text>20px distance, 0.6s duration</Text>
              </div>
            </BaseCard>
          </FadeSlideIn>

          <FadeSlideIn direction='top' distance={30} duration={0.5}>
            <BaseCard>
              <div className={cardContentClass}>
                <Text variant='large'>slide from top</Text>
                <Text>30px distance, 0.5s duration</Text>
              </div>
            </BaseCard>
          </FadeSlideIn>

          <FadeUp distance={25} duration={0.7}>
            <BaseCard>
              <div className={cardContentClass}>
                <Text variant='large'>fade up manual</Text>
                <Text>25px distance, 0.7s duration</Text>
              </div>
            </BaseCard>
          </FadeUp>

          <FadeIn duration={1.0}>
            <BaseCard>
              <div className={cardContentClass}>
                <Text variant='large'>simple fade in</Text>
                <Text>1.0s duration, no movement</Text>
              </div>
            </BaseCard>
          </FadeIn>
        </div>
      </div>
    </div>
  );
};

export default AnimationDemo;

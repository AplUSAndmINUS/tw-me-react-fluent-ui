import React from 'react';

import { ImageCard } from '../../theme/components/card/card-image/card-image';
import { BulletPoint } from '../../theme/components/bullet-point/bullet-point';
import { PercentageBullet } from '../../theme/components/percentage-bullet/percentage-bullet';
import { ViewportGrid } from '../../theme/layouts/ViewportGrid';
import { Container } from '../../theme/layouts/Container';
import { Typography } from '../../theme/components/typography/typography';

import SERVICES_EXPORTS from './constants';
import { useDeviceOrientation } from '../../theme/hooks/useMediaQuery';
import { useAppTheme } from '../../theme/hooks/useAppTheme';
const linkedIn = require('./assets/images/LinkedInTerenceW1024x1536.jpeg');

const H2Title = ({ name }: { name: string }) => {
  const { theme } = useAppTheme();

  return (
    <Typography
      variant='h2'
      textAlign='left'
      color={theme.palette.themePrimary}
      margin='1rem 0'
      fontSize={theme.typography.fontSizes.clamp7}
      fontVariationSettings='wght 400,wdth 300,slnt 0'
      textTransform='lowercase'
      fontWeight={100}
    >
      {name}
    </Typography>
  );
};

interface ServicesProps {
  currentView?:
    | 'about'
    | 'services'
    | 'training'
    | 'consulting'
    | 'development'
    | 'design';
}

export const ProfessionalSummary: React.FC<{
  currentView: ServicesProps['currentView'];
}> = ({ currentView }) => {
  const { theme } = useAppTheme();
  const orientation = useDeviceOrientation();
  const isMobile =
    orientation === 'portrait' ||
    orientation === 'tablet-portrait' ||
    orientation === 'large-portrait';

  // Get the appropriate data based on current view
  const getBulletPoints = () => {
    switch (currentView) {
      case 'about':
        return SERVICES_EXPORTS.ABOUT_BULLET_POINTS;
      case 'services':
        return SERVICES_EXPORTS.SERVICES_BULLET_POINTS;
      case 'training':
        return SERVICES_EXPORTS.TRAINING_BULLET_POINTS;
      case 'consulting':
        return SERVICES_EXPORTS.CONSULTING_BULLET_POINTS;
      case 'development':
        return SERVICES_EXPORTS.DEVELOPMENT_BULLET_POINTS;
      case 'design':
        return SERVICES_EXPORTS.DESIGN_BULLET_POINTS;
      default:
        return SERVICES_EXPORTS.ABOUT_BULLET_POINTS;
    }
  };

  const getTitle = () => {
    switch (currentView) {
      case 'about':
        return 'Professional Summary';
      case 'services':
        return 'Our Services';
      case 'training':
        return 'Training Programs';
      case 'consulting':
        return 'Consulting Services';
      case 'development':
        return 'Development Services';
      case 'design':
        return 'Design Services';
      default:
        return 'Professional Summary';
    }
  };

  const getSummary = () => {
    switch (currentView) {
      case 'about':
        return SERVICES_EXPORTS.ABOUT_PROFESSIONAL_SUMMARY;
      case 'services':
        return 'We offer a comprehensive range of professional services designed to help your business grow and succeed in the digital landscape.';
      case 'training':
        return "Enhance your team's skills with our comprehensive training programs designed for modern web development and design practices.";
      case 'consulting':
        return 'Get expert guidance and strategic insights to optimize your technology stack and development processes.';
      case 'development':
        return 'Full-stack development services to bring your digital products to life with modern technologies and best practices.';
      case 'design':
        return 'User-centered design solutions that create meaningful and engaging experiences for your customers.';
      default:
        return SERVICES_EXPORTS.ABOUT_PROFESSIONAL_SUMMARY;
    }
  };

  const bulletPoints = getBulletPoints();

  // Group bullet points into pairs for desktop layout
  const createPairs = (items: typeof bulletPoints) => {
    const pairs = [];
    for (let i = 0; i < items.length; i += 2) {
      if (i + 1 >= items.length) {
        pairs.push([items[i]]);
      } else {
        pairs.push([items[i], items[i + 1]]);
      }
    }
    return pairs;
  };

  const bulletPairs = createPairs(bulletPoints);

  return (
    <>
      <H2Title name={getTitle()} />
      <Typography
        variant='p'
        textAlign='left'
        color={theme.palette.neutralPrimary}
        marginBottom='2rem'
      >
        {getSummary()}
      </Typography>
      <Container
        display='flex'
        flexDirection='column'
        gap={theme.spacing.m}
        paddingLeft='0'
        paddingRight='0'
        style={{ width: '100%', padding: '0 !important' }}
      >
        {isMobile
          ? bulletPoints.map((point) => (
              <BulletPoint
                key={point.name}
                name={point.name}
                description={point.description}
              />
            ))
          : bulletPairs.map((pair, rowIndex) => (
              <div
                key={rowIndex}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: theme.spacing.s,
                  width: '100%',
                  padding: 0,
                }}
              >
                {pair.map((point) => (
                  <BulletPoint
                    key={point.name}
                    name={point.name}
                    description={point.description}
                  />
                ))}
              </div>
            ))}
      </Container>
    </>
  );
};

interface PercentageCirclesProps {
  isMobile: boolean;
  currentView: ServicesProps['currentView'];
}

export const PercentageCircles: React.FC<PercentageCirclesProps> = ({
  isMobile,
  currentView,
}) => {
  const { theme } = useAppTheme();

  // Only show skills section for 'about' view
  if (currentView !== 'about') {
    return null;
  }

  return (
    <>
      <H2Title name='Skills' />
      <div
        style={{
          display: 'grid',
          gap: theme.spacing.s,
          padding: isMobile ? '0' : `0 ${theme.spacing.l}`,
          gridTemplateColumns: isMobile
            ? '1fr 1fr'
            : 'repeat(auto-fit, minmax(150px, 1fr))',
          gridAutoRows: 'min-content',
          alignItems: 'start',
          justifyItems: 'center',
          width: '100%',
          maxWidth: '100%',
        }}
      >
        {SERVICES_EXPORTS.ABOUT_PERCENTAGE_POINTS.map((skill, index) => (
          <PercentageBullet
            key={skill.name + index.toString()}
            percentage={skill.percentage}
            name={skill.name}
            description={skill.description}
            isMobile={isMobile}
          />
        ))}
      </div>
    </>
  );
};

export const Services: React.FC<ServicesProps> = ({
  currentView = 'services',
}) => {
  const orientation = useDeviceOrientation();

  const getImageText = () => {
    switch (currentView) {
      case 'about':
        return SERVICES_EXPORTS.ABOUT_CONTENT[0].title;
      case 'services':
        return 'Our Services';
      case 'training':
        return 'Training Programs';
      case 'consulting':
        return 'Consulting';
      case 'development':
        return 'Development';
      case 'design':
        return 'Design Services';
      default:
        return 'Services';
    }
  };

  return (
    <ViewportGrid
      leftChildren={<ImageCard image={linkedIn} imageText={getImageText()} />}
      rightChildren={
        <div>
          <ProfessionalSummary currentView={currentView} />
          <PercentageCircles
            isMobile={orientation === 'portrait'}
            currentView={currentView}
          />
        </div>
      }
      respectLayoutPreference={true}
    />
  );
};

export default Services;

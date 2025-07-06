import React from 'react';

import { ImageCard } from '../../theme/components/card/card-image/card-image';
import { BulletPoint } from '../../theme/components/bullet-point/bullet-point';
import { PercentageBullet } from '../../theme/components/percentage-bullet/percentage-bullet';
import { ViewportGrid } from '../../theme/layouts/ViewportGrid';
import { Container } from '../../theme/layouts/Container';
import { Typography } from '../../theme/components/typography/typography';

import ABOUT_EXPORTS from './constants';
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

export const ProfessionalSummary: React.FC = () => {
  const { theme } = useAppTheme();
  const orientation = useDeviceOrientation();
  const isMobile =
    orientation === 'portrait' ||
    orientation === 'tablet-portrait' ||
    orientation === 'large-portrait'; // Or use your useIsMobile() hook if available

  // Group bullet points into pairs for desktop layout
  const createPairs = (items: typeof ABOUT_EXPORTS.ABOUT_BULLET_POINTS) => {
    const pairs = [];
    for (let i = 0; i < items.length; i += 2) {
      // If this is the last item and there's no pair, just add it alone
      if (i + 1 >= items.length) {
        pairs.push([items[i]]);
      } else {
        pairs.push([items[i], items[i + 1]]);
      }
    }
    return pairs;
  };

  const bulletPairs = createPairs(ABOUT_EXPORTS.ABOUT_BULLET_POINTS);

  return (
    <>
      <H2Title name='Professional Summary' />
      <Typography
        variant='p'
        textAlign='left'
        color={theme.palette.neutralPrimary}
        marginBottom='2rem'
      >
        {ABOUT_EXPORTS.ABOUT_PROFESSIONAL_SUMMARY}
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
          ? // Mobile layout - stack all items vertically
            ABOUT_EXPORTS.ABOUT_BULLET_POINTS.map((point) => (
              <BulletPoint
                key={point.name}
                name={point.name}
                description={point.description}
              />
            ))
          : // Desktop layout - display two items per row
            bulletPairs.map((pair, rowIndex) => (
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
}

export const PercentageCircles: React.FC<PercentageCirclesProps> = ({
  isMobile,
}) => {
  const { theme } = useAppTheme();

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
          gridAutoRows: 'min-content', // Ensure rows only take up necessary space
          alignItems: 'start', // Align items to the start
          justifyItems: 'center', // Center items horizontally
          width: '100%',
          maxWidth: '100%',
        }}
      >
        {ABOUT_EXPORTS.ABOUT_PERCENTAGE_POINTS.map((skill, index) => (
          <PercentageBullet
            key={skill + index.toString()}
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

export const About: React.FC = () => {
  const orientation = useDeviceOrientation();

  return (
    <ViewportGrid
      leftChildren={
        <ImageCard
          image={linkedIn}
          imageText={ABOUT_EXPORTS.ABOUT_CONTENT[0].title}
        />
      }
      rightChildren={
        <div>
          <ProfessionalSummary />
          <PercentageCircles isMobile={orientation === 'portrait'} />
        </div>
      }
      respectLayoutPreference={true}
    />
  );
};

export default About;

// TODO: REMOVE THIS CODE
// const AboutContent = (theme: IExtendedTheme) => {
//   return (
//     <div
//       style={{
//         display: 'grid',
//         gridTemplateColumns: '1fr 1fr',
//         gap: '1rem',
//         padding: '1rem',
//       }}
//     >
//       {Array.from({ length: 20 }).map((_, index) => (
//         <React.Fragment key={index}>
//           <div
//             style={{
//               color: theme.palette.neutralPrimary,
//               padding: '8px',
//               borderBottom: `1px solid ${theme.palette.neutralLight}`,
//             }}
//           >
//             This is my About Page! (Column 1)
//           </div>
//           <div
//             style={{
//               color: theme.palette.neutralPrimary,
//               padding: '8px',
//               borderBottom: `1px solid ${theme.palette.neutralLight}`,
//             }}
//           >
//             This is my About Page! (Column 2)
//           </div>
//         </React.Fragment>
//       ))}
//     </div>
//   );
// };

import React from 'react';

import { ImageCard } from '../../theme/components/card/card-image/card-image';
import { BulletPoint } from '../../theme/components/bullet-point/bullet-point';
import { PercentageBullet } from '../../theme/components/percentage-bullet/percentage-bullet';
import { ViewportGrid } from '../../theme/layouts/ViewportGrid';
import { Container } from '../../theme/layouts/Container';

import ABOUT_EXPORTS from './constants';
import { useDeviceOrientation } from '../../theme/hooks/useMediaQuery';
import { useAppTheme } from '../../theme/hooks/useAppTheme';

export const ProfessionalSummary: React.FC = () => {
  const { theme } = useAppTheme();
  const orientation = useDeviceOrientation();
  const isMobile = orientation === 'portrait'; // Or use your useIsMobile() hook if available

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
    <Container
      display='flex'
      flexDirection='column'
      gap={theme.spacing.m}
      padding={theme.spacing.l}
      style={{ width: '100%' }}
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
            <Container
              key={rowIndex}
              display='grid'
              gridTemplateColumns='1fr 1fr'
              gap={theme.spacing.m}
              width='100%'
            >
              {pair.map((point) => (
                <BulletPoint
                  key={point.name}
                  name={point.name}
                  description={point.description}
                />
              ))}
            </Container>
          ))}
    </Container>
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
    <Container
      display='grid'
      gap={theme.spacing.l}
      padding={theme.spacing.l}
      gridTemplateColumns='1fr 1fr'
      className='w-100'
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
    </Container>
  );
};

export const About: React.FC = () => {
  const orientation = useDeviceOrientation();

  return (
    <ViewportGrid
      leftChildren={
        <ImageCard
          orientation={orientation}
          image={ABOUT_EXPORTS.ABOUT_CONTENT[0].image}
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

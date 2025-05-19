import React from 'react';

import { ImageCard } from '../../theme/components/card/card-image/card-image';
import { BulletPoint } from '../../theme/components/bullet-point/bullet-point';
import { PercentageBullet } from '../../theme/components/percentage-bullet/percentage-bullet';
import { ViewportGrid } from '../../theme/layouts/ViewportGrid';
import { Container } from '../../theme/layouts/Container';
// import { useAppTheme } from '../../theme/hooks/useAppTheme';
// import { IExtendedTheme } from '../../theme/theme';
import { useDeviceOrientation } from '../../theme/hooks/useMediaQuery';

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

export const ProfessionalSummary: React.FC = () => {
  return (
    <Container
      display='grid'
      gap='0.25rem'
      padding='0.5rem'
      alignItems='center'
      gridTemplateColumns='1fr 1fr'
    >
      <BulletPoint />
    </Container>
  );
};

export const PercentageCircles: React.FC = () => {
  return (
    <PercentageBullet
      number={99}
      skillText='Something to put here for the bullet'
    />
  );
};

export const About: React.FC = () => {
  // const { theme } = useAppTheme();
  const orientation = useDeviceOrientation();

  return (
    <ViewportGrid
      leftChildren={<ImageCard orientation={orientation} />}
      rightChildren={
        <div>
          <ProfessionalSummary />
          <PercentageCircles />
        </div>
      }
      respectLayoutPreference={true}
    />
  );
};

export default About;

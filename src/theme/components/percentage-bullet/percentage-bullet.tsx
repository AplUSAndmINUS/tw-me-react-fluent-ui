import { Box, Grid, Typography } from '@mui/material';

import { Circle, OutlinedCircle } from './styled';

interface PercentageBulletProps {
  isDarkMode: boolean;
  isMobile: boolean;
  number: number;
  skillText: string;
}

export const PercentageBullet = ({
  isDarkMode,
  isMobile,
  number,
  skillText,
}: PercentageBulletProps) => {
  return (
    <Grid
      className="percentage-bullet"
      item
      xs={2}
      alignItems="center"
      justifyContent="center"
      flexDirection="column"
      maxWidth={!isMobile ? '150px' : '200px'}
    >
      <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center">
        <OutlinedCircle
          isDarkMode={isDarkMode}
          isMobile={isMobile}
          number={number}
        >
          <Circle
            cx="50"
            cy="50"
            r="47"
            transform="rotate(-100, 50, 50)"
            fill="none"
            isDarkMode={isDarkMode}
            isMobile={isMobile}
            number={number}
          />
          <foreignObject x="0" y="0" width="100" height="100">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
              }}
            >
              <Typography
                variant="h3"
                margin={0}
                padding={0}
                fontSize="2.75rem !important"
                style={{
                  transform: 'translate(-50%, -50%)',
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  opacity: isDarkMode ? 0.9 : 1,
                }}
              >
                {number}
              </Typography>
            </div>
          </foreignObject>
        </OutlinedCircle>
        <Typography
          variant="h2"
          textAlign="center"
          fontSize="1.5rem !important"
          marginTop={1}
          style={{ textShadow: 'none' }}
          color="textPrimary"
        >
          {skillText}
        </Typography>
      </Box>
    </Grid>
  );
};

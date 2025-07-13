import React from 'react';
import dayjs from 'dayjs';

import { useAppTheme } from '../../hooks/useAppTheme';
import { BaseCard } from '../../components/card/base-card/base-card';
import { Typography } from '../typography/typography';

interface ContentSquareProps {
  name: string;
  date: string;
  onClick?: () => void;
}

export const ContentSquare: React.FC<ContentSquareProps> = ({
  name,
  date,
  onClick,
}) => {
  const { theme } = useAppTheme();

  return (
    <BaseCard
      padding='4rem 2rem'
      onClick={onClick}
      elevation='medium'
      fullWidth
    >
      <Typography
        variant='h2'
        color={theme.palette.themePrimary}
        textAlign='center'
        marginBottom='1rem'
      >
        {name}
      </Typography>
      <Typography
        variant='h5'
        fontSize='clamp(1rem, 2cqi, 2rem)'
        color={theme.palette.themeTertiary}
        textAlign='center'
      >
        {dayjs(date).format('DD MMM, YYYY')}
      </Typography>
    </BaseCard>
  );
};

export default ContentSquare;

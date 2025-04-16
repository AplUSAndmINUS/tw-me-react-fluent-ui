import { Link } from 'react-router-dom';
import moment from 'moment';
import { Typography } from '@mui/material';

import { useDeviceModeAndType } from '../../../utils/hooks/useDeviceModeAndType';
import { ContentCard } from './styled';

interface ContentCardProps {
  date?: string;
  link?: string;
  title?: string;
}

export const MuiContentCard = ({ date, link, title }: ContentCardProps) => {
  const { deviceType } = useDeviceModeAndType();

  const today = moment().format('D MMMM, 2023');

  // need to figure out the hover state of the card so the drop shadow is darker

  return (
    <Link
      to={link || '/'}
      style={{
        textDecoration: 'none',
      }}
    >
      <ContentCard
        sx={{
          boxShadow: '0 0.25rem 0.25rem rgba(0,0,0,0.25)',
          '&.hover': {
            boxShadow: '0.25rem 0.5rem 0.5rem rgba(0,0,0,0.4)',
          },
        }}
      >
        <Typography
          variant="h3"
          textAlign="center"
          paddingTop={deviceType === 'mobile' ? 0 : 1}
          sx={{
            textShadow: 'none',
          }}
        >
          {title || 'blog'}
        </Typography>
        <Typography
          variant="h5"
          textAlign="center"
          sx={{
            textShadow: 'none',
          }}
        >
          {date || today}
        </Typography>
      </ContentCard>
    </Link>
  );
};

export default MuiContentCard;

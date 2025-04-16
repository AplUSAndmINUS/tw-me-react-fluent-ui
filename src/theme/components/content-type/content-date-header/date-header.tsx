import { Typography } from '@mui/material';

import { DateHeader } from './styled';

interface ContentDateHeaderProps {
  date: number | string;
}

export const ContentDateHeader = ({ date }: ContentDateHeaderProps) => {
  return (
    <>
      <DateHeader
        sx={{
          borderRadius: 0,
        }}
      >
        <Typography variant='h4'>{date || 2024}</Typography>
      </DateHeader>
    </>
  );
};

export default ContentDateHeader;

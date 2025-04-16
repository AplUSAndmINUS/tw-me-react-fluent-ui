// import { Typography } from '@mui/material';

interface ContentDateHeaderProps {
  date: number | string;
}

export const ContentDateHeader = ({ date }: ContentDateHeaderProps) => {
  return (
    <div
      style={{
        borderRadius: 0,
      }}
    >
      <h4>{date || 2024}</h4>
    </div>
  );
};

export default ContentDateHeader;

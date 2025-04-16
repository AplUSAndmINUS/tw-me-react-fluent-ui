import { Box } from '@mui/material';

import { StyledLineSpinner } from './styled';

export const LineSpinner = () => {
  return (
    <Box
      display='flex'
      justifyContent='center'
      alignItems='center'
      width='100%'
    >
      <StyledLineSpinner />
    </Box>
  );
};

export default LineSpinner;

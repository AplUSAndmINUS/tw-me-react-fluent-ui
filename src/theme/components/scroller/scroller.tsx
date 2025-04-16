import { Grid } from '@mui/material';

import { useHomeBackgroundImage } from '../../utils/hooks/useHomeBackgroundImage';
import { DownArrow, ScrollText } from './styled';
import { useWindowWidthHeight } from '../../utils/hooks/useWindowWidthHeight';
import useScrollPosition from '../../utils/hooks/useScrollPosition';

export interface ScrollerProps {
  text: string;
}

export const Scroller = ({ text }: ScrollerProps) => {
  const { isHomePage } = useHomeBackgroundImage();
  const isPageBottom = useScrollPosition();
  const windowHeight = useWindowWidthHeight().windowHeight;

  return isPageBottom ? (
    <Grid
      container
      alignItems="baseline"
      flexDirection="row"
      justifyContent="center"
      marginTop={2}
      marginBottom={2}
      position="fixed"
      bottom={windowHeight && windowHeight < 600 ? 0 : '2rem'}
      right={0}
      left={0}
      spacing={1}
    >
      <Grid item>
        <ScrollText isHomePage={isHomePage}>{text}</ScrollText>
      </Grid>
      <Grid item>
        <DownArrow isHomePage={isHomePage} />
      </Grid>
    </Grid>
  ) : null;
};

export default Scroller;

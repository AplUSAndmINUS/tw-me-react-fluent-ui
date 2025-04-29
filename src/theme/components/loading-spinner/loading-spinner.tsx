import { Spinner, SpinnerSize } from '@fluentui/react/lib/Spinner';

import { GridContainer } from '../../layouts/grid-components';
import { useAppTheme } from '../../ThemeProvider';

const LineSpinner = () => {
  const { theme } = useAppTheme();

  const spinnerStyles = {
    color: theme.palette.themePrimary,
    fontSize: '1.5rem',
  };

  return (
    <GridContainer
      display='flex'
      alignItems='center'
      justifyContent='center'
      width='100%'
    >
      <Spinner size={SpinnerSize.large} style={spinnerStyles} />
    </GridContainer>
  );
};

export default LineSpinner;

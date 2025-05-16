import { Spinner, SpinnerSize } from '@fluentui/react/lib/Spinner';

import { LayoutGrid } from '../../layouts/LayoutGrid';
import { useAppTheme } from '../../hooks/useAppTheme';

const FluentSpinner = () => {
  const { theme } = useAppTheme();

  const spinnerStyles = {
    color: theme.palette.themePrimary,
    fontSize: '4rem',
  };

  return (
    <LayoutGrid
      display='flex'
      alignItems='center'
      justifyContent='center'
      width='100%'
    >
      <Spinner size={SpinnerSize.large} style={spinnerStyles} />
    </LayoutGrid>
  );
};

export default FluentSpinner;

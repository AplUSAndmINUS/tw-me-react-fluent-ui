import { Spinner } from '@fluentui/react';

import { GridContainer } from '../../layouts/grid-components';

const LineSpinner = () => {
  return (
    <GridContainer
      alignItems='center'
      justifyContent='center'
      width='100%'
    >
      <Spinner />
    </GridContainer>
  );
};

export default LineSpinner;

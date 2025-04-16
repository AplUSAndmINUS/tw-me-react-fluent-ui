import { Spinner, Stack } from '@fluentui/react';

export const LineSpinner = () => {
  return (
    <Stack
      horizontalAlign='center'
      verticalAlign='center'
      styles={{ root: { width: '100%' } }}
    >
      <Spinner />
    </Stack>
  );
};

export default LineSpinner;

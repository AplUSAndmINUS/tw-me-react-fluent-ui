import React from 'react';

import { ViewportGrid } from '../../theme/layouts/ViewportGrid';
import { UnderConstruction } from '../home/home';

export const ContactMe: React.FC = () => {
  return (
    <ViewportGrid
      leftChildren={<div>This is my Contact Me Page!</div>}
      rightChildren={<UnderConstruction />}
    />
  );
};

export default ContactMe;

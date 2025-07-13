import React from 'react';
import { UnifiedContentPage } from '../unified-content-page/unified-content-page';

interface ServicesUnifiedProps {
  contentType?: 'services';
}

export const ServicesUnified: React.FC<ServicesUnifiedProps> = ({
  contentType = 'services',
}) => {
  return <UnifiedContentPage contentType={contentType} />;
};

export default ServicesUnified;

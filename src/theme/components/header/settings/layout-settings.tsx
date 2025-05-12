// src/theme/components/navigation/settings/LayoutSettings.tsx
import React from 'react';

import { useAppTheme } from '../../../hooks/useAppTheme';
import { FluentToggle } from '../../form-elements/toggle/toggle';

export const LayoutSettings: React.FC = () => {
  const {
    layoutPreference,
    readingDirection,
    toggleLayoutPreference,
    toggleReadingDirection,
  } = useAppTheme();

  return (
    <div>
      <FluentToggle
        label='Display content for left-handed people'
        checked={layoutPreference === 'left-handed'}
        onChange={toggleLayoutPreference}
      />
      <FluentToggle
        label='Show content read right-to-left'
        checked={readingDirection === 'rtl'}
        onChange={toggleReadingDirection}
      />
    </div>
  );
};

import React from 'react';

// Stores
import { useUserPreferencesStore } from '../../store/store-specs/userPreferencesStore';

// Components
import { ViewportGrid } from '../../theme/layouts/grid-components';

export const Home: React.FC = () => {
  const { preferences } = useUserPreferencesStore();

  return (
    <ViewportGrid
      leftChildren={<p>Left Content</p>}
      rightChildren={<p>This is my Home Page!</p>}
      isHomePage={true}
      respectLayoutPreference={true}
      backgroundImage={preferences.backgroundImage}
    />
  );
};

export default Home;

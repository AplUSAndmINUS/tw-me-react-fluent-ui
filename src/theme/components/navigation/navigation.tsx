// src/theme/components/navigation/Navigation.tsx
import React from 'react';

import { NavigationBar } from './navigation-bar';
import { NavigationModal } from './navigation-modal';
import { NavigationMenu } from './navigation-menu';
import { NavigationSettings } from './settings/navigation-settings';

export const Navigation: React.FC = () => {
  const [activeModal, setActiveModal] = React.useState<
    'menu' | 'settings' | null
  >(null);
  const [isViewTransitioning, setIsViewTransitioning] = React.useState(false);

  const handleModalClose = () => {
    setActiveModal(null);
  };

  const handleSettingsClick = () => {
    if (activeModal === 'settings') {
      setActiveModal(null);
    } else if (activeModal === 'menu') {
      setIsViewTransitioning(true);
      setTimeout(() => {
        setActiveModal('settings');
        setIsViewTransitioning(false);
      }, 300);
    } else {
      setActiveModal('settings');
    }
  };

  const handleMenuClick = () => {
    if (activeModal === 'menu') {
      setActiveModal(null);
    } else if (activeModal === 'settings') {
      setIsViewTransitioning(true);
      setTimeout(() => {
        setActiveModal('menu');
        setIsViewTransitioning(false);
      }, 300);
    } else {
      setActiveModal('menu');
    }
  };

  return (
    <>
      <NavigationBar
        onSettingsClick={handleSettingsClick}
        onMenuClick={handleMenuClick}
      />
      <NavigationModal isOpen={activeModal !== null} onClose={handleModalClose}>
        <div
          style={{
            opacity: isViewTransitioning ? 0 : 1,
            transition: 'all 0.3s ease-in-out',
            height: '100%',
            width: '100%',
          }}
        >
          {activeModal === 'menu' && (
            <NavigationMenu onClose={handleModalClose} />
          )}
          {activeModal === 'settings' && (
            <NavigationSettings onClose={handleModalClose} />
          )}
        </div>
      </NavigationModal>
    </>
  );
};

import { useState, useEffect } from 'react';
import { useUserPreferencesStore } from '../../store/store-specs/userPreferencesStore';

/**
 * Hook to manage the subscribe modal display logic
 * Shows the modal randomly but only once, respects user preferences
 */
export const useSubscribeModal = () => {
  const [showModal, setShowModal] = useState(false);
  const [hasCheckedForDisplay, setHasCheckedForDisplay] = useState(false);

  const {
    preferences,
    setSubscribeModalShown,
    setSubscribeModalDismissed,
  } = useUserPreferencesStore();

  const {
    subscribeModalShown,
    subscribeModalDismissed,
    isSubscribedToUpdates,
    onboardingDoneOrSkipped,
  } = preferences;

  useEffect(() => {
    // Don't show during onboarding or if already checked
    if (!onboardingDoneOrSkipped || hasCheckedForDisplay) {
      return;
    }

    // Don't show if already shown, dismissed, or user is subscribed
    if (subscribeModalShown || subscribeModalDismissed || isSubscribedToUpdates) {
      setHasCheckedForDisplay(true);
      return;
    }

    // Random delay between 3-10 seconds after the page loads
    const randomDelay = Math.random() * 7000 + 3000;
    
    const timer = setTimeout(() => {
      // Random chance to show (30% probability)
      const shouldShow = Math.random() < 0.3;
      
      if (shouldShow) {
        setShowModal(true);
        setSubscribeModalShown(true);
      }
      
      setHasCheckedForDisplay(true);
    }, randomDelay);

    return () => clearTimeout(timer);
  }, [
    onboardingDoneOrSkipped,
    subscribeModalShown,
    subscribeModalDismissed,
    isSubscribedToUpdates,
    hasCheckedForDisplay,
    setSubscribeModalShown,
  ]);

  const handleClose = () => {
    setShowModal(false);
  };

  const handleDismiss = () => {
    setSubscribeModalDismissed(true);
    setShowModal(false);
  };

  return {
    showModal,
    handleClose,
    handleDismiss,
  };
};
import React, { useState, useEffect } from 'react';
import {
  TextField,
  Checkbox,
  MessageBar,
  MessageBarType,
  IconButton,
  Spinner,
  SpinnerSize,
} from '@fluentui/react';
import { motion, AnimatePresence } from 'framer-motion';

import { useAppTheme } from '../../../theme/hooks/useAppTheme';
import { useReducedMotion } from '../../../theme/hooks/useReducedMotion';
import { FluentButton } from '../../../theme/components/button/button';
import { FadeUp } from '../../../theme/components/animations/fade-animations';
import { useSubscribeStore } from '../../../store/store-specs/subscribeStore';
import { useUserPreferencesStore } from '../../../store/store-specs/userPreferencesStore';

interface SubscribeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDismiss: () => void;
}

export const SubscribeModal: React.FC<SubscribeModalProps> = ({
  isOpen,
  onClose,
  onDismiss,
}) => {
  const { theme } = useAppTheme();
  const { shouldReduceMotion } = useReducedMotion();
  const [isVisible, setIsVisible] = useState(isOpen);
  const [showContent, setShowContent] = useState(false);

  const {
    formData,
    isLoading,
    error,
    isSubmitted,
    setEmail,
    setPreferences,
    submitSubscription,
    validateEmail,
    resetForm,
    clearError,
  } = useSubscribeStore();

  const { setSubscribedToUpdates } = useUserPreferencesStore();

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      const delay = shouldReduceMotion ? 10 : 150;
      setTimeout(() => setShowContent(true), delay);
    } else {
      setShowContent(false);
      const timeout = setTimeout(() => {
        setIsVisible(false);
        resetForm();
      }, shouldReduceMotion ? 10 : 300);
      return () => clearTimeout(timeout);
    }
  }, [isOpen, shouldReduceMotion, resetForm]);

  const handleEmailChange = (
    _: React.FormEvent<HTMLInputElement | HTMLTextAreaElement>,
    newValue?: string
  ) => {
    setEmail(newValue || '');
    if (error) {
      clearError();
    }
  };

  const handlePreferenceChange = (
    key: keyof typeof formData.preferences,
    checked?: boolean
  ) => {
    setPreferences({ [key]: checked || false });
  };

  const handleSubmit = async () => {
    const success = await submitSubscription(formData);
    if (success) {
      setSubscribedToUpdates(true);
      setTimeout(() => {
        onClose();
      }, 2000);
    }
  };

  const handleDismiss = () => {
    onDismiss();
    onClose();
  };

  const modalStyles = {
    backdrop: {
      position: 'fixed' as const,
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: theme.isInverted
        ? 'rgba(0, 0, 0, 0.8)'
        : 'rgba(0, 0, 0, 0.6)',
      zIndex: theme.zIndices.modal,
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'center',
      cursor: 'pointer',
    },
    modal: {
      backgroundColor: theme.semanticColors.bodyBackground,
      borderRadius: theme.borderRadius.container.modal,
      boxShadow: theme.shadows.modal,
      maxWidth: '500px',
      width: '90%',
      maxHeight: '80vh',
      overflowY: 'auto' as const,
      marginBottom: '20px',
      cursor: 'default',
      border: `1px solid ${theme.palette.neutralTertiary}`,
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: theme.spacing.l,
      borderBottom: `1px solid ${theme.palette.neutralTertiaryAlt}`,
    },
    title: {
      ...theme.typography.fonts.h3,
      color: theme.semanticColors.bodyText,
      margin: 0,
    },
    content: {
      padding: theme.spacing.l,
    },
    privacyNotice: {
      backgroundColor: theme.palette.neutralLighter,
      padding: theme.spacing.m,
      borderRadius: theme.borderRadius.container.card,
      marginBottom: theme.spacing.m,
      border: `1px solid ${theme.palette.neutralTertiaryAlt}`,
    },
    privacyText: {
      ...theme.typography.fonts.small,
      color: theme.semanticColors.bodyText,
      margin: 0,
      lineHeight: '1.4',
    },
    formGroup: {
      marginBottom: theme.spacing.m,
    },
    checkboxGroup: {
      marginTop: theme.spacing.s,
    },
    actions: {
      display: 'flex',
      gap: theme.spacing.s,
      justifyContent: 'flex-end',
      marginTop: theme.spacing.l,
    },
    successMessage: {
      textAlign: 'center' as const,
      padding: theme.spacing.l,
    },
    successTitle: {
      ...theme.typography.fonts.h4,
      color: theme.semanticColors.successText,
      marginBottom: theme.spacing.s,
    },
    successText: {
      ...theme.typography.fonts.medium,
      color: theme.semanticColors.bodyText,
    },
  };

  const slideUpVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 100,
      scale: shouldReduceMotion ? 1 : 0.95,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: shouldReduceMotion ? 1000 : 300,
        damping: shouldReduceMotion ? 100 : 25,
        duration: shouldReduceMotion ? 0 : 0.4,
      },
    },
    exit: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 50,
      scale: shouldReduceMotion ? 1 : 0.95,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.2,
      },
    },
  };

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: shouldReduceMotion ? 0 : 0.3 }
    },
    exit: { 
      opacity: 0,
      transition: { duration: shouldReduceMotion ? 0 : 0.2 }
    },
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          style={modalStyles.backdrop}
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={handleDismiss}
        >
          <motion.div
            style={modalStyles.modal}
            variants={slideUpVariants}
            initial="hidden"
            animate={showContent ? "visible" : "hidden"}
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            {isSubmitted ? (
              <div style={modalStyles.successMessage}>
                <FadeUp delay={0.2}>
                  <h3 style={modalStyles.successTitle}>Thank You!</h3>
                  <p style={modalStyles.successText}>
                    You've successfully subscribed to our updates. We'll keep you informed about new content and features.
                  </p>
                </FadeUp>
              </div>
            ) : (
              <>
                <div style={modalStyles.header}>
                  <h2 style={modalStyles.title}>Stay Updated</h2>
                  <IconButton
                    iconProps={{ iconName: 'Cancel' }}
                    onClick={handleDismiss}
                    styles={{
                      root: {
                        color: theme.semanticColors.bodyText,
                        backgroundColor: 'transparent',
                      },
                      rootHovered: {
                        backgroundColor: theme.palette.neutralTertiaryAlt,
                      },
                    }}
                  />
                </div>

                <div style={modalStyles.content}>
                  <div style={modalStyles.privacyNotice}>
                    <p style={modalStyles.privacyText}>
                      <strong>Privacy Notice:</strong> We respect your privacy and will never sell your email address to anyone. 
                      You'll only receive updates about new content on this site, and you can unsubscribe at any time.
                    </p>
                  </div>

                  {error && (
                    <MessageBar
                      messageBarType={MessageBarType.error}
                      onDismiss={clearError}
                      styles={{
                        root: { marginBottom: theme.spacing.m },
                      }}
                    >
                      {error}
                    </MessageBar>
                  )}

                  <div style={modalStyles.formGroup}>
                    <TextField
                      label="Email Address"
                      placeholder="Enter your email address"
                      value={formData.email}
                      onChange={handleEmailChange}
                      errorMessage={formData.email ? validateEmail(formData.email) : undefined}
                      disabled={isLoading}
                      styles={{
                        root: { width: '100%' },
                        field: {
                          fontSize: theme.typography.fonts.medium.fontSize,
                        },
                      }}
                      required
                    />
                  </div>

                  <div style={modalStyles.checkboxGroup}>
                    <p style={{ ...theme.typography.fonts.medium, marginBottom: theme.spacing.s }}>
                      What would you like to receive updates about?
                    </p>
                    
                    <Checkbox
                      label="New blog posts and articles"
                      checked={formData.preferences.blogUpdates}
                      onChange={(_, checked) => handlePreferenceChange('blogUpdates', checked)}
                      disabled={isLoading}
                      styles={{
                        root: { marginBottom: theme.spacing.xs },
                      }}
                    />
                    
                    <Checkbox
                      label="New content and portfolio updates"
                      checked={formData.preferences.contentUpdates}
                      onChange={(_, checked) => handlePreferenceChange('contentUpdates', checked)}
                      disabled={isLoading}
                      styles={{
                        root: { marginBottom: theme.spacing.xs },
                      }}
                    />
                    
                    <Checkbox
                      label="General announcements"
                      checked={formData.preferences.generalUpdates}
                      onChange={(_, checked) => handlePreferenceChange('generalUpdates', checked)}
                      disabled={isLoading}
                      styles={{
                        root: { marginBottom: theme.spacing.xs },
                      }}
                    />
                  </div>

                  <div style={modalStyles.actions}>
                    <FluentButton
                      variant="secondary"
                      isOutlined
                      onClick={handleDismiss}
                      isDisabled={isLoading}
                    >
                      No Thanks
                    </FluentButton>
                    
                    <FluentButton
                      variant="primary"
                      onClick={handleSubmit}
                      isDisabled={isLoading || !formData.email || !!validateEmail(formData.email)}
                    >
                      {isLoading ? (
                        <>
                          <Spinner size={SpinnerSize.xSmall} />
                          Subscribing...
                        </>
                      ) : (
                        'Subscribe'
                      )}
                    </FluentButton>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
import React from 'react';

import { useAppTheme } from '../../theme/hooks/useAppTheme';
import { Typography } from '../../theme/components/typography/typography';
import { Container } from '../../theme/layouts/Container';
import { FluentInput } from '../../theme/components/form-elements/input/input';
import { FluentButton } from '../../theme/components/button/button';
import { BookingsButton } from '../../theme/components/button/bookings-button/bookings-button';
import { useContactStore } from '../../store/store-specs/contactStore';
import { useIsMobile } from '../../theme/hooks/useMediaQuery';

interface FormValidation {
  name: string | null;
  email: string | null;
  message: string | null;
}

const ContactForm: React.FC = () => {
  const { theme } = useAppTheme();
  const isMobile = useIsMobile();

  // Use Zustand contact store
  const store = useContactStore();
  const {
    formData,
    isSubmitting,
    submitSuccess,
    error,
    setFormData,
    submitContactForm,
    resetForm,
    clearErrors,
    clearSubmissionStatus,
  } = store;

  // Log the entire store state for debugging
  React.useEffect(() => {
    console.log('🔍 Full store state:', store);
  }, [store]);

  // Debug logging for important state changes only
  React.useEffect(() => {
    if (isSubmitting || submitSuccess || error) {
      console.log('📊 Contact form state change:', {
        isSubmitting,
        submitSuccess,
        error,
      });
    }
  }, [isSubmitting, submitSuccess, error]);

  // Local validation state for real-time feedback
  const [validationErrors, setValidationErrors] =
    React.useState<FormValidation>({
      name: null,
      email: null,
      message: null,
    });

  const [hasBeenSubmitted, setHasBeenSubmitted] = React.useState(false);

  // Validate individual fields
  const validateField = React.useCallback(
    (fieldName: string, value: string): string | null => {
      switch (fieldName) {
        case 'name':
          if (!value || value.trim().length < 2) {
            return 'Name is required and must be at least 2 characters';
          }
          return null;
        case 'email':
          if (!value || value.trim().length === 0) {
            return 'Email is required';
          }
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(value.trim())) {
            return 'Please enter a valid email address';
          }
          return null;
        case 'message':
          if (!value || value.trim().length < 10) {
            return 'Message is required and must be at least 10 characters';
          }
          return null;
        default:
          return null;
      }
    },
    []
  );

  // Validate all fields
  const validateAllFields = React.useCallback(() => {
    const errors: FormValidation = {
      name: validateField('name', formData.name),
      email: validateField('email', formData.email),
      message: validateField('message', formData.message),
    };
    setValidationErrors(errors);
    return !errors.name && !errors.email && !errors.message;
  }, [formData, validateField]);

  // Real-time validation
  const handleChange = (fieldName: string) => (value: string) => {
    // Update the store
    setFormData({ [fieldName]: value });

    // Clear previous errors when user starts typing
    clearErrors();

    // Real-time validation if form has been submitted
    if (hasBeenSubmitted) {
      const error = validateField(fieldName, value);
      setValidationErrors((prev) => ({
        ...prev,
        [fieldName]: error,
      }));
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setHasBeenSubmitted(true);

    // Clear previous submission status
    clearSubmissionStatus();

    // Validate all fields
    if (!validateAllFields()) {
      return;
    }

    try {
      const success = await submitContactForm();
      if (success) {
        // Reset validation state on successful submission
        setValidationErrors({ name: null, email: null, message: null });
        setHasBeenSubmitted(false);
        // Note: Don't call resetForm() here as it clears the success state
        // The form will be reset when the user starts typing again or manually
      }
    } catch (err) {
      // console.error('Form submission error:', err);
    }
  };

  // Clear success status after a delay
  React.useEffect(() => {
    if (submitSuccess) {
      const timer = setTimeout(() => {
        clearSubmissionStatus();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [submitSuccess, clearSubmissionStatus]);

  return (
    <Container maxWidth='1000px'>
      <Typography
        variant='h2'
        textAlign='left'
        color={theme.palette.themePrimary}
        fontSize={theme.typography.fontSizes.clamp7}
        fontVariationSettings='wght 400,wdth 300,slnt 0'
        marginTop={isMobile ? theme.spacing.m : undefined}
      >
        Let's connect!
      </Typography>
      <Typography
        variant='p'
        color={theme.palette.neutralPrimary}
        marginBottom={theme.spacing.m}
        noHyphens
      >
        Let's discuss your needs and goals! Whether you're seeking project
        estimates, personalized training, strategic consulting, or web
        development solutions—I'm happy to help. Send me a message or click the
        button below to get started!
      </Typography>
      <BookingsButton />
      <Typography
        variant='h2'
        textAlign='left'
        color={theme.palette.themePrimary}
        margin='3rem 0 0'
        fontSize={theme.typography.fontSizes.clamp7}
        fontVariationSettings='wght 400,wdth 300,slnt 0'
      >
        Contact Me Form
      </Typography>

      {/* Debug all values */}
      <div
        style={{
          backgroundColor: '#f0f0f0',
          padding: '10px',
          margin: '10px 0',
          fontFamily: 'monospace',
          fontSize: '12px',
        }}
      >
        <div>submitSuccess: {String(submitSuccess)}</div>
        <div>typeof submitSuccess: {typeof submitSuccess}</div>
        <div>isSubmitting: {String(isSubmitting)}</div>
        <div>error: {String(error)}</div>
        <button
          onClick={() => {
            console.log('Manual test: setting submitSuccess to true');
            const state = useContactStore.getState();
            console.log('Current state before manual set:', state);
            useContactStore.setState({ submitSuccess: true });
            console.log('State after manual set:', useContactStore.getState());
          }}
          style={{ marginTop: '5px', padding: '5px' }}
        >
          Test Success State
        </button>
      </div>

      {/* Show success message */}
      {submitSuccess === true && (
        <div
          style={{
            backgroundColor: '#d4edda',
            color: '#155724',
            padding: '12px',
            marginBottom: '16px',
            borderRadius: '4px',
            border: '1px solid #c3e6cb',
          }}
        >
          ✅ Message sent successfully! Thank you for contacting me.
        </div>
      )}

      {/* Show error message */}
      {error && (
        <Typography
          variant='p'
          color={theme.semanticColors.errorText}
          marginBottom={theme.spacing.m}
          padding={theme.spacing.m}
          style={{
            backgroundColor: theme.semanticColors.errorBackground,
            borderRadius: theme.borderRadius.container.button,
            border: `1px solid ${theme.semanticColors.errorText}`,
          }}
        >
          ❌ {error}
        </Typography>
      )}

      <form onSubmit={handleSubmit}>
        <FluentInput
          type='text'
          label='name'
          placeholder='enter your name'
          value={formData.name}
          id='name'
          name='name'
          onChange={handleChange('name')}
          required
          error={!!validationErrors.name}
          errorMessage={validationErrors.name || undefined}
        />

        <FluentInput
          type='email'
          label='email'
          placeholder='enter your email'
          value={formData.email}
          id='email'
          name='email'
          onChange={handleChange('email')}
          required
          error={!!validationErrors.email}
          errorMessage={validationErrors.email || undefined}
        />

        <FluentInput
          type='textarea'
          label='message'
          placeholder='enter a message'
          value={formData.message}
          id='message'
          name='message'
          onChange={handleChange('message')}
          required
          error={!!validationErrors.message}
          errorMessage={validationErrors.message || undefined}
        />

        <FluentButton type='submit' disabled={isSubmitting}>
          {isSubmitting ? 'Sending...' : 'Send'}
        </FluentButton>
      </form>
    </Container>
  );
};

export const ContactMe: React.FC = () => {
  return <ContactForm />;
};

export default ContactMe;

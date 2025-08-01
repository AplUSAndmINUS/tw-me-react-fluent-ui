import React from 'react';

import { useAppTheme } from '../../theme/hooks/useAppTheme';
import { Typography } from '../../theme/components/typography/typography';
import { Container } from '../../theme/layouts/Container';
import { FluentInput } from '../../theme/components/form-elements/input/input';
import { FluentButton } from '../../theme/components/button/button';
import { BookingsButton } from '../../theme/components/button/bookings-button/bookings-button';

interface FormData {
  name: string;
  email: string;
  message: string;
}

const ContactForm: React.FC = () => {
  const [formData, setFormData] = React.useState<FormData>({
    name: '',
    email: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const { theme } = useAppTheme();

  const handleChange = (name: string) => (value: string) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Basic validation
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      alert('Please fill in all fields.');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);

    try {
      // Here you would typically send the data to your backend
      console.log('Form Data Submitted:', formData);

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Reset form after successful submission
      setFormData({
        name: '',
        email: '',
        message: '',
      });

      alert('Message sent successfully!');
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Error sending message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Container maxWidth='1000px'>
      <Typography
        variant='h3'
        color={theme.palette.themePrimary}
        marginBottom={theme.spacing.s}
        style={{ marginTop: '1rem' }}
      >
        Let's connect!
      </Typography>
      <Typography
        variant='p'
        color={theme.palette.neutralPrimary}
        marginBottom={theme.spacing.m}
        noHyphens
      >
        I’d love to hear from you. Feel free to reach out via social media or
        use the contact form below to start a conversation. Whether you're
        seeking project estimates, personalized training, strategic consulting,
        or web development solutions—I’m happy to offer tailored guidance that
        aligns with your goals.
      </Typography>
      <Typography
        variant='blockquote'
        color={theme.palette.neutralSecondary}
        noHyphens
      >
        Let’s build something intentional—click the{' '}
        <strong>Book a free consultation</strong> button below! Or if you
        prefer, just drop me a line by filling out the form below. I'll get back
        to you within 24-48 hours.
      </Typography>
      <BookingsButton />
      <Typography
        variant='h3'
        color={theme.palette.themePrimary}
        marginTop={theme.spacing.xxl}
        marginBottom={theme.spacing.s}
        style={{ marginTop: '1rem' }}
      >
        Contact Me
      </Typography>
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
        />

        <FluentButton
          type='submit'
          disabled={isSubmitting}
          onSubmit={handleSubmit}
        >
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

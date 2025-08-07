/**
 * Contact Form Integration Test
 * Tests the integration of the contact form with Zustand store and validation
 */

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ContactMe } from '../pages/contact-me/contact-me';
import { useContactStore } from '../store/store-specs/contactStore';

// Mock the content data manager
jest.mock('../utils/contentDataManager', () => ({
  CONTENT_API_FLAGS: {
    contact: true,
  },
  isApiAvailable: () => false, // Mock API as not available for testing
}));

describe('Contact Form Integration', () => {
  beforeEach(() => {
    // Reset the contact store before each test
    useContactStore.getState().resetForm();
  });

  it('should render the contact form with all required fields', () => {
    render(<ContactMe />);
    
    expect(screen.getByText('Contact Me Form')).toBeInTheDocument();
    expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/message/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /send/i })).toBeInTheDocument();
  });

  it('should show API status in development mode', () => {
    const originalEnv = process.env.NODE_ENV;
    process.env.NODE_ENV = 'development';
    
    render(<ContactMe />);
    
    expect(screen.getByText(/API Status: Using fallback mode/i)).toBeInTheDocument();
    
    process.env.NODE_ENV = originalEnv;
  });

  it('should show validation errors for empty fields', async () => {
    render(<ContactMe />);
    
    const submitButton = screen.getByRole('button', { name: /send/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/Name is required and must be at least 2 characters/i)).toBeInTheDocument();
    });
  });

  it('should show email validation error for invalid email format', async () => {
    render(<ContactMe />);
    
    const nameInput = screen.getByLabelText(/name/i);
    const emailInput = screen.getByLabelText(/email/i);
    const messageInput = screen.getByLabelText(/message/i);
    const submitButton = screen.getByRole('button', { name: /send/i });

    fireEvent.change(nameInput, { target: { value: 'John Doe' } });
    fireEvent.change(emailInput, { target: { value: 'invalid-email' } });
    fireEvent.change(messageInput, { target: { value: 'This is a test message that is long enough' } });
    
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/Please enter a valid email address/i)).toBeInTheDocument();
    });
  });

  it('should accept valid form data and show fallback message', async () => {
    // Mock window.alert
    const alertSpy = jest.spyOn(window, 'alert').mockImplementation(() => {});
    
    render(<ContactMe />);
    
    const nameInput = screen.getByLabelText(/name/i);
    const emailInput = screen.getByLabelText(/email/i);
    const messageInput = screen.getByLabelText(/message/i);
    const submitButton = screen.getByRole('button', { name: /send/i });

    fireEvent.change(nameInput, { target: { value: 'John Doe' } });
    fireEvent.change(emailInput, { target: { value: 'john.doe@example.com' } });
    fireEvent.change(messageInput, { target: { value: 'This is a test message that is long enough for validation' } });
    
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(alertSpy).toHaveBeenCalledWith(
        'Contact form submission is currently unavailable. Please try again later or contact directly via email.'
      );
    });

    alertSpy.mockRestore();
  });

  it('should update form data in Zustand store when typing', () => {
    render(<ContactMe />);
    
    const nameInput = screen.getByLabelText(/name/i);
    fireEvent.change(nameInput, { target: { value: 'Test Name' } });

    const store = useContactStore.getState();
    expect(store.formData.name).toBe('Test Name');
  });

  it('should show minimum length validation for message field', async () => {
    render(<ContactMe />);
    
    const nameInput = screen.getByLabelText(/name/i);
    const emailInput = screen.getByLabelText(/email/i);
    const messageInput = screen.getByLabelText(/message/i);
    const submitButton = screen.getByRole('button', { name: /send/i });

    fireEvent.change(nameInput, { target: { value: 'John Doe' } });
    fireEvent.change(emailInput, { target: { value: 'john.doe@example.com' } });
    fireEvent.change(messageInput, { target: { value: 'short' } }); // Too short message
    
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/Message is required and must be at least 10 characters/i)).toBeInTheDocument();
    });
  });
});
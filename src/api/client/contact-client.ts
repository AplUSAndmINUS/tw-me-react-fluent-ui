/**
 * ContactMe API Client
 * Handles contact form submission operations
 */

import { BaseApiClient } from './base-client';
import {
  ContactMeDTO,
  ContactResponse,
  ApiResponse,
  RequestOptions,
} from '../types';

export class ContactApiClient extends BaseApiClient {
  /**
   * Submit contact form
   * Uses internal Azure Function endpoint for SMTP email sending
   * Endpoint: POST /api/smtp
   */
  async submitContactForm(
    contactData: ContactMeDTO,
    options?: RequestOptions
  ): Promise<ApiResponse<ContactResponse | null>> {
    this.validateContactRequest(contactData);

    // Use internal Azure Function endpoint for contact form submission
    // This bypasses the external API and uses the Static Web App's built-in function
    const endpoint = '/api/smtp';
    
    // Create a direct fetch request to the Azure Function
    // This allows us to use the internal function without going through the base API client
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(contactData),
      });

      const responseData = await response.json();

      if (!response.ok) {
        return {
          success: false,
          data: null,
          message: responseData.message || 'Failed to submit contact form',
          timestamp: new Date().toISOString(),
        };
      }

      return {
        success: true,
        data: responseData as ContactResponse,
        message: responseData.message,
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      return {
        success: false,
        data: null,
        message: error instanceof Error ? error.message : 'Network error occurred',
        timestamp: new Date().toISOString(),
      };
    }
  }

  /**
   * Validate contact form request
   */
  private validateContactRequest(data: ContactMeDTO): void {
    // Required fields
    if (!data.name) {
      throw new Error('Name is required');
    }
    if (!data.email) {
      throw new Error('Email is required');
    }
    if (!data.message) {
      throw new Error('Message is required');
    }

    // Name validation
    if (data.name.trim().length < 2) {
      throw new Error('Name must be at least 2 characters');
    }

    // Email validation with basic regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email.trim())) {
      throw new Error('Please provide a valid email address');
    }

    // Message validation
    if (data.message.trim().length < 10) {
      throw new Error('Message must be at least 10 characters');
    }
  }
}

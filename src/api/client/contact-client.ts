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
      // console.log('🚀 Submitting contact form to:', endpoint);
      // console.log('📤 Contact data:', contactData);

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(contactData),
      });

      // console.log('📥 Response status:', response.status);
      // console.log(
      //   '📥 Response headers:',
      //   Object.fromEntries(response.headers.entries())
      // );

      // Check if response has content before trying to parse JSON
      const contentType = response.headers.get('content-type');
      const hasContent = response.headers.get('content-length') !== '0';

      // console.log('📄 Content-Type:', contentType);
      // console.log('📏 Has content:', hasContent);

      let responseData: any = {};

      // Only try to parse JSON if we have content and it's JSON
      if (hasContent && contentType?.includes('application/json')) {
        try {
          const responseText = await response.text();
          // console.log('📝 Raw response text:', responseText);

          if (responseText.trim()) {
            responseData = JSON.parse(responseText);
          } else {
            // console.warn('⚠️ Empty response body');
            responseData = {
              success: false,
              message: 'Empty response from server',
            };
          }
        } catch (parseError) {
          // console.error('❌ JSON parse error:', parseError);
          return {
            success: false,
            data: null,
            message: 'Invalid JSON response from server',
            timestamp: new Date().toISOString(),
          };
        }
      } else {
        // Handle non-JSON or empty responses
        const responseText = await response.text();
        // console.log('📝 Non-JSON response:', responseText);

        if (!response.ok) {
          return {
            success: false,
            data: null,
            message:
              responseText || `HTTP ${response.status}: ${response.statusText}`,
            timestamp: new Date().toISOString(),
          };
        }

        // For successful non-JSON responses
        responseData = {
          success: true,
          message: 'Request completed successfully',
        };
      }

      // console.log('🎯 Parsed response data:', responseData);

      if (!response.ok) {
        return {
          success: false,
          data: null,
          message:
            responseData.message ||
            `HTTP ${response.status}: Failed to submit contact form`,
          timestamp: new Date().toISOString(),
        };
      }

      return {
        success: true,
        data: responseData as ContactResponse,
        message: responseData.message || 'Contact form submitted successfully',
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      // console.error('❌ Contact form submission error:', error);
      return {
        success: false,
        data: null,
        message:
          error instanceof Error ? error.message : 'Network error occurred',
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

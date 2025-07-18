/**
 * Debug Utility for API Configuration
 * Use this to debug API configuration issues
 */

import { createApiConfig } from '../api/config';
import { isApiAvailable } from '../utils/contentDataManager';

export const debugApiConfig = () => {
  console.group('🔍 API Configuration Debug');

  // Check environment variables
  console.log('Environment Variables:');
  console.log(
    '  NEXT_PUBLIC_API_BASE_URL:',
    process.env.NEXT_PUBLIC_API_BASE_URL || 'NOT SET'
  );
  console.log(
    '  NEXT_PUBLIC_CDN_BASE_URL:',
    process.env.NEXT_PUBLIC_CDN_BASE_URL || 'NOT SET'
  );
  console.log(
    '  NEXT_PUBLIC_API_KEY:',
    process.env.NEXT_PUBLIC_API_KEY ? 'SET (hidden)' : 'NOT SET'
  );
  console.log(
    '  NEXT_PUBLIC_ENVIRONMENT:',
    process.env.NEXT_PUBLIC_ENVIRONMENT || 'NOT SET'
  );
  console.log(
    '  NEXT_PUBLIC_BRANCH:',
    process.env.NEXT_PUBLIC_BRANCH || 'NOT SET'
  );

  // Check API availability
  console.log('\nAPI Availability Check:');
  console.log('  isApiAvailable():', isApiAvailable());

  // Check API configuration
  try {
    const config = createApiConfig();
    console.log('\nAPI Configuration:');
    console.log('  baseUrl:', config.baseUrl);
    console.log('  cdnBaseUrl:', config.cdnBaseUrl);
    console.log('  apiKey:', config.apiKey ? 'SET (hidden)' : 'NOT SET');
    console.log('  environment:', config.environment);
    console.log('  timeout:', config.timeout);
    console.log('  enableLogging:', config.enableLogging);
  } catch (error) {
    console.error('  Error creating API config:', error);
  }

  console.groupEnd();
};

// Auto-run debug in development
if (process.env.NODE_ENV === 'development') {
  debugApiConfig();
}

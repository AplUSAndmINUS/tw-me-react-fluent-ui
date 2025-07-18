/**
 * Environment Test Component
 * This component will help debug environment variable loading
 */

import React from 'react';

export const EnvironmentTest: React.FC = () => {
  const envVars = React.useMemo(() => ({
    REACT_APP_API_BASE_URL: process.env.REACT_APP_API_BASE_URL,
    REACT_APP_CDN_BASE_URL: process.env.REACT_APP_CDN_BASE_URL,
    REACT_APP_API_KEY: process.env.REACT_APP_API_KEY,
    REACT_APP_ENVIRONMENT: process.env.REACT_APP_ENVIRONMENT,
    REACT_APP_BRANCH: process.env.REACT_APP_BRANCH,
    NODE_ENV: process.env.NODE_ENV,
  }), []);

  React.useEffect(() => {
    console.group('🔍 Environment Variables Test');
    Object.entries(envVars).forEach(([key, value]) => {
      if (key === 'NEXT_PUBLIC_API_KEY' && value) {
        console.log(`${key}: ${value.slice(0, 10)}...${value.slice(-10)} (${value.length} chars)`);
      } else {
        console.log(`${key}: ${value || 'NOT SET'}`);
      }
    });
    console.groupEnd();
  }, [envVars]);

  return (
    <div style={{ 
      padding: '20px', 
      backgroundColor: '#f0f0f0', 
      margin: '20px', 
      borderRadius: '8px',
      fontFamily: 'monospace'
    }}>
      <h3>Environment Variables Debug</h3>
      <div style={{ display: 'grid', gap: '8px' }}>
        {Object.entries(envVars).map(([key, value]) => (
          <div key={key} style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontWeight: 'bold' }}>{key}:</span>
            <span style={{ color: value ? 'green' : 'red' }}>
              {key === 'NEXT_PUBLIC_API_KEY' && value 
                ? `${value.slice(0, 10)}...${value.slice(-10)} (${value.length} chars)`
                : value || 'NOT SET'
              }
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EnvironmentTest;

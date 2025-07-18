#!/usr/bin/env node

console.log('🔍 Environment Debug Script');
console.log('==========================');

const envVars = [
  'NEXT_PUBLIC_API_BASE_URL',
  'NEXT_PUBLIC_CDN_BASE_URL', 
  'NEXT_PUBLIC_API_KEY',
  'NEXT_PUBLIC_ENVIRONMENT',
  'NEXT_PUBLIC_BRANCH',
  'NODE_ENV'
];

envVars.forEach(varName => {
  const value = process.env[varName];
  if (varName === 'NEXT_PUBLIC_API_KEY' && value) {
    console.log(`${varName}: ${value.slice(0, 10)}...${value.slice(-10)} (${value.length} chars)`);
  } else {
    console.log(`${varName}: ${value || 'NOT SET'}`);
  }
});

console.log('\n🧪 Testing API availability logic...');
const hasApiUrl = !!process.env.NEXT_PUBLIC_API_BASE_URL;
const hasApiKey = !!process.env.NEXT_PUBLIC_API_KEY;
const hasCdnUrl = !!process.env.NEXT_PUBLIC_CDN_BASE_URL;
const isAvailable = hasApiUrl && hasApiKey && hasCdnUrl;

console.log(`API URL present: ${hasApiUrl}`);
console.log(`API Key present: ${hasApiKey}`);
console.log(`CDN URL present: ${hasCdnUrl}`);
console.log(`API Available: ${isAvailable}`);

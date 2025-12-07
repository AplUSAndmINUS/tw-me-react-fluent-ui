// Manual validation test for Contact Me form
// This can be run in a Node.js environment or browser console

// Validation functions (extracted from contact-me.tsx)
const validateField = (fieldName, value) => {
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
};

// Test cases
const testCases = [
  // Valid inputs
  { 
    name: 'John Doe', 
    email: 'john@example.com', 
    message: 'This is a valid message with more than 10 characters',
    expected: { name: null, email: null, message: null }
  },
  
  // Empty inputs
  { 
    name: '', 
    email: '', 
    message: '',
    expected: { 
      name: 'Name is required and must be at least 2 characters', 
      email: 'Email is required', 
      message: 'Message is required and must be at least 10 characters' 
    }
  },
  
  // Invalid name (too short)
  { 
    name: 'J', 
    email: 'john@example.com', 
    message: 'This is a valid message',
    expected: { 
      name: 'Name is required and must be at least 2 characters', 
      email: null, 
      message: null 
    }
  },
  
  // Invalid email
  { 
    name: 'John Doe', 
    email: 'invalid-email', 
    message: 'This is a valid message',
    expected: { 
      name: null, 
      email: 'Please enter a valid email address', 
      message: null 
    }
  },
  
  // Invalid message (too short)
  { 
    name: 'John Doe', 
    email: 'john@example.com', 
    message: 'Short',
    expected: { 
      name: null, 
      email: null, 
      message: 'Message is required and must be at least 10 characters' 
    }
  },
  
  // Edge cases
  { 
    name: '  ', 
    email: '  ', 
    message: '  ',
    expected: { 
      name: 'Name is required and must be at least 2 characters', 
      email: 'Email is required', 
      message: 'Message is required and must be at least 10 characters' 
    }
  },
  
  // Minimum valid inputs
  { 
    name: 'Jo', 
    email: 'a@b.co', 
    message: '1234567890',
    expected: { name: null, email: null, message: null }
  }
];

// Run tests
// console.log('🧪 Contact Form Validation Tests\n');

testCases.forEach((testCase, index) => {
  // console.log(`Test ${index + 1}:`);
  // console.log(`Input: name="${testCase.name}", email="${testCase.email}", message="${testCase.message}"`);
  
  const result = {
    name: validateField('name', testCase.name),
    email: validateField('email', testCase.email),
    message: validateField('message', testCase.message)
  };
  
  const passed = 
    result.name === testCase.expected.name &&
    result.email === testCase.expected.email &&
    result.message === testCase.expected.message;
  
  // console.log(`Expected: ${JSON.stringify(testCase.expected)}`);
  // console.log(`Result:   ${JSON.stringify(result)}`);
  // console.log(`Status:   ${passed ? '✅ PASS' : '❌ FAIL'}\n`);
});

// console.log('📊 Test Summary:');
// console.log(`Total tests: ${testCases.length}`);

// Additional email validation tests
// console.log('\n📧 Email Validation Edge Cases:');

const emailTests = [
  { email: 'test@example.com', valid: true },
  { email: 'user.name@domain.co.uk', valid: true },
  { email: 'user+tag@example.org', valid: true },
  { email: 'user@sub.domain.com', valid: true },
  { email: 'invalid.email', valid: false },
  { email: '@domain.com', valid: false },
  { email: 'user@', valid: false },
  { email: 'user@@domain.com', valid: false },
  { email: 'user@domain', valid: false },
  { email: '', valid: false },
  { email: '   ', valid: false }
];

emailTests.forEach((test, index) => {
  const result = validateField('email', test.email);
  const isValid = result === null;
  const passed = isValid === test.valid;
  
  // console.log(`Email Test ${index + 1}: "${test.email}" -> ${isValid ? 'Valid' : 'Invalid'} ${passed ? '✅' : '❌'}`);
});

// console.log('\n✨ Validation testing complete!');
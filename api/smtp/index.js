/**
 * Azure Function: Send Email via SMTP2Go
 *
 * This function handles contact form submissions and sends emails using SMTP2Go service.
 * Environment variables required:
 * - SMTP_USER: SMTP2Go username
 * - SMTP_PASS: SMTP2Go password
 * - SMTP_HOST: SMTP2Go host (default: mail.smtp2go.com)
 * - SMTP_PORT: SMTP port (default: 2525)
 * - EMAIL_FROM: Sender email address
 * - EMAIL_TO: Recipient email address(es)
 */

const nodemailer = require('nodemailer');

// Helper function to escape HTML
function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  return text.replace(/[&<>"']/g, function (m) {
    return map[m];
  });
}

module.exports = async function (context, req) {
  context.log('SMTP Email Function triggered', {
    method: req.method,
    headers: req.headers,
    hasBody: !!req.body,
  });

  // Set CORS headers
  const origin = req.headers.origin;
  const isAllowed =
    origin &&
    (origin === 'https://terencewaters.com' ||
      origin.endsWith('.terencewaters.com') ||
      origin.startsWith('http://localhost:') ||
      origin.startsWith('https://localhost:'));
  const allowOrigin = isAllowed ? origin : 'https://terencewaters.com';

  // Initialize response with proper defaults
  context.res = {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': allowOrigin,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Credentials': 'false',
      'X-RateLimit-Limit': '10',
      'X-RateLimit-Window': '15min',
      'Access-Control-Allow-Headers': 'Content-Type, x-api-key',
    },
    body: JSON.stringify({ initialized: true }),
  };

  // Add debug logging for environment variables
  context.log('🔧 Environment check:', {
    hasSmtpUser: !!process.env.SMTP_USER,
    hasSmtpPass: !!process.env.SMTP_PASS,
    hasEmailFrom: !!process.env.EMAIL_FROM,
    hasEmailTo: !!process.env.EMAIL_TO,
    smtpHost: process.env.SMTP_HOST || 'mail.smtp2go.com',
    smtpPort: process.env.SMTP_PORT || '2525',
  });

  // Handle OPTIONS preflight request
  if (req.method === 'OPTIONS') {
    context.res.status = 200;
    context.res.body = JSON.stringify({ success: true });
    context.log('OPTIONS request handled');
    return;
  }

  // Only allow POST requests
  if (req.method !== 'POST') {
    context.res.status = 405;
    context.res.body = JSON.stringify({
      success: false,
      message: 'Method not allowed. Use POST.',
    });
    return;
  }

  try {
    // Log request details for debugging
    context.log('Request body:', req.body);

    // Validate request body exists
    if (!req.body) {
      context.log.error('❌ No request body provided');
      context.res.status = 400;
      context.res.headers['Content-Type'] = 'application/json';
      context.res.body = JSON.stringify({
        success: false,
        message: 'Request body is required',
      });
      return;
    }

    // Extract and validate request body
    const { name, email, message } = req.body;

    // Validation
    const errors = [];

    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      errors.push('Name is required and must be at least 2 characters');
    }

    if (!email || typeof email !== 'string') {
      errors.push('Email is required');
    } else {
      // Basic email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.trim())) {
        errors.push('Email format is invalid');
      }
    }

    if (!message || typeof message !== 'string' || message.trim().length < 10) {
      errors.push('Message is required and must be at least 10 characters');
    }

    if (errors.length > 0) {
      context.log('❌ Validation errors:', errors);
      context.res.status = 400;
      context.res.body = JSON.stringify({
        success: false,
        message: errors.join(', '),
        errors,
      });
      return;
    }

    // Get SMTP configuration from environment variables
    const smtpConfig = {
      host: process.env.SMTP_HOST || 'mail.smtp2go.com',
      port: parseInt(process.env.SMTP_PORT || '2525', 10),
      secure: false, // Use STARTTLS
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
      // Enhanced TLS configuration for SMTP2Go
      tls: {
        ciphers: 'SSLv3',
        rejectUnauthorized: true,
        minVersion: 'TLSv1.2',
      },
      // Connection timeout settings
      connectionTimeout: 60000, // 60 seconds
      greetingTimeout: 30000, // 30 seconds
      socketTimeout: 60000, // 60 seconds
    };

    // Verify SMTP credentials are configured
    if (!smtpConfig.auth.user || !smtpConfig.auth.pass) {
      context.log.error('❌ SMTP credentials not configured');
      context.res.status = 500;
      context.res.headers['Content-Type'] = 'application/json';
      context.res.body = JSON.stringify({
        success: false,
        message:
          'Email service is not properly configured. Please contact the administrator.',
      });
      return;
    }

    const emailFrom = process.env.EMAIL_FROM || 'noreply@terencewaters.com';
    const emailTo = process.env.EMAIL_TO || 'contact@terencewaters.com';

    // Sanitize and prepare data for email
    const sanitizedName = name.replace(/[\r\n]/g, '').substring(0, 100);
    const trimmedEmail = email.trim();
    const escapedName = escapeHtml(sanitizedName);
    const escapedEmail = escapeHtml(trimmedEmail);
    const escapedMessage = escapeHtml(message);

    // Create transporter
    const transporter = nodemailer.createTransport(smtpConfig);

    // Verify SMTP connection
    try {
      await transporter.verify();
      context.log('✅ SMTP connection verified successfully');
    } catch (verifyError) {
      context.log.error('❌ SMTP connection verification failed:', verifyError);
      context.res.status = 500;
      context.res.headers['Content-Type'] = 'application/json';
      context.res.body = JSON.stringify({
        success: false,
        message:
          'Email service is temporarily unavailable. Please try again later.',
      });
      return;
    }

    // Email content
    const mailOptions = {
      from: `"${sanitizedName}" <${emailFrom}>`,
      replyTo: trimmedEmail,
      to: emailTo,
      subject: `Contact Form Submission from ${sanitizedName}`,
      text: `
Name: ${sanitizedName}
Email: ${trimmedEmail}

Message:
${message}

---
This email was sent from the contact form on terencewaters.com
      `.trim(),
      html: `
<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      font-family: Arial, sans-serif;
      line-height: 1.6;
      color: #333;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      padding: 20px;
    }
    .header {
      background-color: #0078d4;
      color: white;
      padding: 20px;
      border-radius: 5px 5px 0 0;
    }
    .content {
      background-color: #f5f5f5;
      padding: 20px;
      border-radius: 0 0 5px 5px;
    }
    .field {
      margin-bottom: 15px;
    }
    .field-label {
      font-weight: bold;
      color: #0078d4;
    }
    .message-box {
      background-color: white;
      padding: 15px;
      border-left: 3px solid #0078d4;
      margin-top: 10px;
    }
    .footer {
      margin-top: 20px;
      padding-top: 20px;
      border-top: 1px solid #ddd;
      font-size: 12px;
      color: #666;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h2>New Contact Form Submission</h2>
    </div>
    <div class="content">
      <div class="field">
        <div class="field-label">Name:</div>
        <div>${escapedName}</div>
      </div>
      <div class="field">
        <div class="field-label">Email:</div>
        <div><a href="mailto:${escapedEmail}">${escapedEmail}</a></div>
      </div>
      <div class="field">
        <div class="field-label">Message:</div>
        <div class="message-box">${escapedMessage.replace(/\n/g, '<br>')}</div>
      </div>
      <div class="footer">
        This email was sent from the contact form on terencewaters.com
      </div>
    </div>
  </div>
</body>
</html>
      `.trim(),
    };

    // Send email
    context.log('Sending email...');
    const info = await transporter.sendMail(mailOptions);
    context.log('Email sent successfully:', info.messageId);

    // Send success response
    context.log('✅ Email sent successfully, returning success response');
    context.res.status = 200;
    context.res.headers['Content-Type'] = 'application/json';
    context.res.body = JSON.stringify({
      success: true,
      message:
        'Contact form submitted successfully. We will get back to you soon!',
    });
  } catch (error) {
    context.log.error('Error in SMTP function:', {
      error: error.message,
      stack: error.stack,
      code: error.code,
    });

    // Handle specific error types
    let errorMessage = 'Failed to send email. Please try again later.';

    if (error.code === 'EAUTH') {
      errorMessage =
        'Email service authentication failed. Please contact the administrator.';
    } else if (error.code === 'ECONNECTION' || error.code === 'ETIMEDOUT') {
      errorMessage =
        'Unable to connect to email service. Please try again later.';
    } else if (error.name === 'SyntaxError') {
      errorMessage = 'Invalid request format.';
    }

    // Ensure we always return valid JSON
    try {
      context.res.status = 500;
      context.res.headers['Content-Type'] = 'application/json';
      context.res.body = JSON.stringify({
        success: false,
        message: errorMessage,
      });
    } catch (jsonError) {
      context.log.error('❌ Error creating JSON response:', jsonError);
      context.res.status = 500;
      context.res.headers['Content-Type'] = 'application/json';
      context.res.body = '{"success":false,"message":"Internal server error"}';
    }
  }
};

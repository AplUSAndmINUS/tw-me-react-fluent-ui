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

module.exports = async function (context, req) {
  context.log('SMTP Email Function triggered');

  // Set CORS headers
  context.res = {
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, x-api-key',
    },
  };

  // Handle OPTIONS preflight request
  if (req.method === 'OPTIONS') {
    context.res.status = 200;
    context.res.body = '';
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
    // Extract and validate request body
    const { name, email, message } = req.body || {};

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
        errors.push('Please provide a valid email address');
      }
    }

    if (!message || typeof message !== 'string' || message.trim().length < 10) {
      errors.push('Message is required and must be at least 10 characters');
    }

    if (errors.length > 0) {
      context.res.status = 400;
      context.res.body = JSON.stringify({
        success: false,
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
      // TLS configuration - use default secure settings
      // rejectUnauthorized defaults to true for secure connections
    };

    // Verify SMTP credentials are configured
    if (!smtpConfig.auth.user || !smtpConfig.auth.pass) {
      context.log.error('SMTP credentials not configured');
      context.res.status = 500;
      context.res.body = JSON.stringify({
        success: false,
        message: 'Email service is not properly configured. Please contact the administrator.',
      });
      return;
    }

    const emailFrom = process.env.EMAIL_FROM || 'noreply@terencewaters.com';
    const emailTo = process.env.EMAIL_TO || 'contact@terencewaters.com';

    // Sanitize name to prevent email header injection
    const sanitizedName = name.replace(/[\r\n]/g, '').substring(0, 100);

    // Create transporter
    const transporter = nodemailer.createTransport(smtpConfig);

    // Helper function to escape HTML
    const escapeHtml = (unsafe) => {
      return unsafe
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
    };

    // Escape user inputs for HTML
    const escapedName = escapeHtml(sanitizedName);
    const escapedEmail = escapeHtml(email);
    const escapedMessage = escapeHtml(message);

    // Email content
    const mailOptions = {
      from: `"${sanitizedName}" <${emailFrom}>`,
      to: emailTo,
      replyTo: email,
      subject: `Contact Form Submission from ${sanitizedName}`,
      text: `
Name: ${sanitizedName}
Email: ${email}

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
    context.res.status = 200;
    context.res.body = JSON.stringify({
      success: true,
      message: 'Contact form submitted successfully. We will get back to you soon!',
    });
  } catch (error) {
    context.log.error('Error sending email:', error);

    // Handle specific error types
    let errorMessage = 'Failed to send email. Please try again later.';

    if (error.code === 'EAUTH') {
      errorMessage = 'Email service authentication failed. Please contact the administrator.';
    } else if (error.code === 'ECONNECTION' || error.code === 'ETIMEDOUT') {
      errorMessage = 'Unable to connect to email service. Please try again later.';
    }

    context.res.status = 500;
    context.res.body = JSON.stringify({
      success: false,
      message: errorMessage,
    });
  }
};

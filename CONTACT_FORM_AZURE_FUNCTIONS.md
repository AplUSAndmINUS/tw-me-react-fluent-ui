# Contact Form Implementation - Azure Functions Integration

## Overview

This document details the implementation of wiring up the Contact Me page to use Azure Functions with SMTP2Go for email sending, replacing the previous external API approach.

## Changes Made

### 1. Azure Functions Setup

Created a new `/api` directory with an Azure Function for handling contact form submissions:

#### **File Structure:**
```
api/
├── smtp/
│   ├── index.js          # Main function handler
│   └── function.json     # Function configuration
├── package.json          # Dependencies (nodemailer)
├── host.json             # Azure Functions configuration
├── .gitignore            # Git ignore rules
├── local.settings.json.example  # Example configuration
└── README.md             # Documentation
```

#### **Key Features:**
- **SMTP Integration**: Uses nodemailer with SMTP2Go service
- **Validation**: Server-side validation for name, email, and message fields
- **CORS Support**: Configured to allow cross-origin requests
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **HTML Email Templates**: Professional email templates for submissions

### 2. Frontend API Client Updates

#### **Updated `src/api/client/contact-client.ts`:**
- Changed endpoint from `/contact` to `/api/smtp` (internal Azure Function)
- Removed dependency on external API base URL
- Implemented direct `fetch` API calls to the internal function
- Updated response handling to match Azure Function response format

### 3. Contact Store Updates

#### **Updated `src/store/store-specs/contactStore.ts`:**
- Updated error handling to use response message from Azure Function
- Removed unused `formatApiError` import
- Improved error messaging for better user experience

### 4. Contact Page UI Restoration

#### **Updated `src/pages/contact-me/contact-me.tsx`:**
- **Re-enabled form UI**: Uncommented all form elements
- **Restored imports**: Re-enabled FluentInput and FluentButton imports
- **Fixed form validation**: Restored real-time validation logic
- **Updated success/error styling**: Changed to use semantic colors from theme
  - `theme.semanticColors.successText` / `successBackground`
  - `theme.semanticColors.errorText` / `errorBackground`
- **Form submission**: Integrated with Zustand store for state management

### 5. Static Web App Configuration

#### **Updated `staticwebapp.config.json`:**
- Added routing configuration for `/api/*` endpoints
- Configured navigation fallback to support SPA routing
- Added CSP header update to allow connections to terencewaters.com domains
- Added 404 handling to rewrite to index.html

### 6. Content Data Manager

The `CONTENT_API_FLAGS.contact` was already set to `true` in `src/utils/contentDataManager.ts` (line 42), so no changes were needed.

## Environment Variables

### Required Azure Static Web App Environment Variables:

```bash
SMTP_USER=your-smtp2go-username
SMTP_PASS=your-smtp2go-password
SMTP_HOST=mail.smtp2go.com
SMTP_PORT=2525
EMAIL_FROM=noreply@terencewaters.com
EMAIL_TO=contact@terencewaters.com
```

### Setup Instructions:

1. **Azure Portal**:
   - Navigate to your Azure Static Web App
   - Go to Configuration > Application settings
   - Add each environment variable

2. **Local Development**:
   - Copy `api/local.settings.json.example` to `api/local.settings.json`
   - Fill in your SMTP2Go credentials

## API Endpoint Details

### **POST /api/smtp**

#### Request Body:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "This is my message"
}
```

#### Validation Rules:
- `name`: Required, minimum 2 characters
- `email`: Required, valid email format
- `message`: Required, minimum 10 characters

#### Success Response:
```json
{
  "success": true,
  "message": "Contact form submitted successfully. We will get back to you soon!"
}
```

#### Error Response:
```json
{
  "success": false,
  "errors": [
    "Name is required and must be at least 2 characters",
    "Please provide a valid email address"
  ]
}
```

## Testing

### Local Testing:

1. **Install Azure Functions Core Tools**:
   ```bash
   npm install -g azure-functions-core-tools@4
   ```

2. **Install function dependencies**:
   ```bash
   cd api
   npm install
   ```

3. **Start Azure Functions**:
   ```bash
   cd api
   func start
   ```

4. **Test the endpoint**:
   ```bash
   curl -X POST http://localhost:7071/api/smtp \
     -H "Content-Type: application/json" \
     -d '{
       "name": "Test User",
       "email": "test@example.com",
       "message": "This is a test message"
     }'
   ```

### Integration Testing:

1. Start both the frontend and Azure Functions locally
2. Navigate to the Contact Me page
3. Fill out and submit the form
4. Verify email delivery in SMTP2Go dashboard

## SMTP2Go Setup

1. **Sign up**: Create account at https://www.smtp2go.com/
2. **Create SMTP user**: Settings > Users > Add User
3. **Configure domain**: Settings > Sending Domains (add SPF, DKIM records)
4. **Get credentials**: Note the username and password
5. **Add to environment**: Update Azure Static Web App configuration

## Security Considerations

- SMTP credentials stored as Azure secrets (never in code)
- Server-side validation prevents malicious input
- Rate limiting can be added via Azure Functions configuration
- CORS configured to allow only necessary origins
- STARTTLS encryption for email transmission

## Deployment

The Azure Function will automatically deploy when you push to your repository through GitHub Actions. Ensure:

1. Environment variables are configured in Azure Portal
2. The `api` folder is included in the repository
3. GitHub Actions workflow includes function deployment

## Troubleshooting

### Common Issues:

1. **"SMTP credentials not configured"**
   - Verify environment variables are set in Azure Portal
   - Check spelling of variable names

2. **"Unable to connect to email service"**
   - Verify SMTP host and port settings
   - Check firewall rules allow outbound SMTP connections

3. **Form submission fails locally**
   - Ensure Azure Functions Core Tools is running
   - Verify `local.settings.json` is configured
   - Check function is listening on correct port

4. **Build warnings about unused variables**
   - These are pre-existing warnings in other files
   - Build succeeds with `CI=false` environment variable

## Files Modified

- ✅ `src/api/client/contact-client.ts` - Updated to use internal Azure Function
- ✅ `src/store/store-specs/contactStore.ts` - Updated error handling
- ✅ `src/pages/contact-me/contact-me.tsx` - Re-enabled form UI
- ✅ `staticwebapp.config.json` - Added routing configuration
- ✅ `api/smtp/index.js` - Created Azure Function
- ✅ `api/smtp/function.json` - Function configuration
- ✅ `api/package.json` - Dependencies
- ✅ `api/host.json` - Host configuration
- ✅ `api/.gitignore` - Git ignore rules
- ✅ `api/local.settings.json.example` - Example settings
- ✅ `api/README.md` - API documentation

## Next Steps

1. Deploy to Azure Static Web App
2. Configure production SMTP credentials
3. Test form submission in production
4. Monitor SMTP2Go dashboard for delivery rates
5. Consider adding CAPTCHA for spam prevention (future enhancement)

## References

- Azure Functions Documentation: https://learn.microsoft.com/en-us/azure/azure-functions/
- SMTP2Go Documentation: https://www.smtp2go.com/docs/
- Nodemailer Documentation: https://nodemailer.com/
- Azure Static Web Apps: https://learn.microsoft.com/en-us/azure/static-web-apps/

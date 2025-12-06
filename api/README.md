# Azure Functions API

This directory contains Azure Functions for the Terence Waters website, designed to run within an Azure Static Web App.

## Structure

```
api/
├── smtp/                    # SMTP email sending function
│   ├── index.js            # Function handler
│   └── function.json       # Function configuration
├── package.json            # Node.js dependencies
├── host.json               # Azure Functions host configuration
├── .gitignore              # Git ignore rules
└── local.settings.json.example  # Example local settings
```

## Setup

### Local Development

1. **Install Azure Functions Core Tools**:
   ```bash
   npm install -g azure-functions-core-tools@4
   ```

2. **Install dependencies**:
   ```bash
   cd api
   npm install
   ```

3. **Create local.settings.json**:
   Copy `local.settings.json.example` to `local.settings.json` and fill in your SMTP credentials:
   ```bash
   cp local.settings.json.example local.settings.json
   ```

4. **Configure SMTP2Go credentials**:
   Update `local.settings.json` with your SMTP2Go credentials:
   ```json
   {
     "IsEncrypted": false,
     "Values": {
       "FUNCTIONS_WORKER_RUNTIME": "node",
       "AzureWebJobsStorage": "",
       "SMTP_HOST": "mail.smtp2go.com",
       "SMTP_PORT": "2525",
       "SMTP_USER": "your-smtp2go-username",
       "SMTP_PASS": "your-smtp2go-password",
       "EMAIL_FROM": "noreply@terencewaters.com",
       "EMAIL_TO": "contact@terencewaters.com"
     }
   }
   ```

5. **Start the Functions runtime**:
   ```bash
   func start
   ```
   The function will be available at `http://localhost:7071/api/smtp`

### Testing Locally

You can test the SMTP function using curl:

```bash
curl -X POST http://localhost:7071/api/smtp \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "message": "This is a test message from the contact form."
  }'
```

Expected response:
```json
{
  "success": true,
  "message": "Contact form submitted successfully. We will get back to you soon!"
}
```

## Functions

### SMTP Email Function

**Endpoint**: `POST /api/smtp`

Handles contact form submissions and sends emails using the SMTP2Go service.

#### Request Body

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hello, I would like to get in touch!"
}
```

#### Validation Rules

- `name`: Required, minimum 2 characters
- `email`: Required, valid email format
- `message`: Required, minimum 10 characters

#### Response (Success)

```json
{
  "success": true,
  "message": "Contact form submitted successfully. We will get back to you soon!"
}
```

#### Response (Validation Error)

```json
{
  "success": false,
  "errors": [
    "Name is required and must be at least 2 characters",
    "Please provide a valid email address"
  ]
}
```

#### Response (Server Error)

```json
{
  "success": false,
  "message": "Failed to send email. Please try again later."
}
```

## Deployment

### Azure Static Web App

This function is designed to be deployed as part of an Azure Static Web App. When you deploy your Static Web App, the functions in this directory will automatically be deployed and made available.

### Environment Variables

Set these environment variables in your Azure Static Web App configuration:

- `SMTP_USER`: Your SMTP2Go username
- `SMTP_PASS`: Your SMTP2Go password (store as a secret)
- `SMTP_HOST`: SMTP server host (default: mail.smtp2go.com)
- `SMTP_PORT`: SMTP server port (default: 2525)
- `EMAIL_FROM`: Sender email address
- `EMAIL_TO`: Recipient email address(es) for contact form submissions

### GitHub Actions

The function will be automatically deployed when you push changes to your repository through the GitHub Actions workflow configured for your Azure Static Web App.

## SMTP2Go Setup

1. **Sign up for SMTP2Go**:
   Visit [https://www.smtp2go.com/](https://www.smtp2go.com/) and create an account.

2. **Get SMTP credentials**:
   - Navigate to Settings > Users
   - Create a new SMTP user or use existing credentials
   - Note down the username and password

3. **Configure sending domain**:
   - Add your domain in Settings > Sending Domains
   - Verify your domain via DNS records (SPF, DKIM, DMARC)

4. **Set up environment variables**:
   Use the credentials from step 2 in your `local.settings.json` or Azure Static Web App configuration.

## Security

- Never commit `local.settings.json` to version control
- Use Azure Key Vault or Azure Static Web App secrets for production credentials
- SMTP passwords should be stored securely and rotated regularly
- The function uses STARTTLS for secure email transmission

## Troubleshooting

### "SMTP credentials not configured" error

Make sure `SMTP_USER` and `SMTP_PASS` environment variables are set correctly.

### "Unable to connect to email service" error

Check your SMTP host and port configuration. Verify that your firewall allows outbound connections to SMTP2Go servers.

### "Email service authentication failed" error

Verify your SMTP2Go credentials are correct and the account is active.

## Dependencies

- **nodemailer**: ^6.9.7 - Email sending library for Node.js

## License

This code is part of the Terence Waters website project.

# 🔍 Unified Workflow Verification Checklist

## ✅ Configuration Verification

### 1. Key Vault Setup

- [x] **Key Vault Created**: `kv-tw-website-vault` in resource group `az-tw-kv`
- [x] **Secrets Stored**:
  - `DEV-X-API-ENVIRONMENT-KEY` = `[REDACTED]`
  - `STAGING-X-API-ENVIRONMENT-KEY` = `[REDACTED]`
  - `PROD-X-API-ENVIRONMENT-KEY` = `[REDACTED]`
- [x] **Service Principal Created**: `github-actions-tw-website`
- [x] **Permissions Granted**: Service Principal has "Key Vault Secrets User" role

### 2. GitHub Secrets Required

- [ ] **AZURE_CREDENTIALS** - Service Principal JSON (see below)
- [ ] **AZURE_SUBSCRIPTION_ID** - `[YOUR_SUBSCRIPTION_ID]`
- [ ] **AZURE_KEYVAULT_NAME** - `kv-tw-website-vault`
- [x] **AZURE_STATIC_WEB_APPS_API_TOKEN_POLITE_STONE_0E6EEEA1E** - Production (existing)
- [x] **AZURE_STATIC_WEB_APPS_API_TOKEN_VICTORIOUS_GRASS_0D4E9261E** - Staging (existing)
- [x] **AZURE_STATIC_WEB_APPS_API_TOKEN_DELIGHTFUL_DUNE_0732BBE1E** - Development (existing)

### 3. Service Principal JSON (AZURE_CREDENTIALS)

```json
{
  "clientId": "[CLIENT_ID]",
  "clientSecret": "[CLIENT_SECRET]",
  "subscriptionId": "[SUBSCRIPTION_ID]",
  "tenantId": "[TENANT_ID]",
  "activeDirectoryEndpointUrl": "https://login.microsoftonline.com",
  "resourceManagerEndpointUrl": "https://management.azure.com/",
  "activeDirectoryGraphResourceId": "https://graph.windows.net/",
  "sqlManagementEndpointUrl": "https://management.core.windows.net:8443/",
  "galleryEndpointUrl": "https://gallery.azure.com/",
  "managementEndpointUrl": "https://management.core.windows.net/"
}
```

### 4. Environment Variable Mapping

The workflow will set these environment variables during build:

**Development (develop branch):**

- `NEXT_PUBLIC_ENVIRONMENT=development`
- `NEXT_PUBLIC_API_BASE_URL=https://mock-dev-api.terencewaters.com`
- `NEXT_PUBLIC_CDN_BASE_URL=https://twmedia-cdn.azureedge.net`
- `NEXT_PUBLIC_API_KEY=[RETRIEVED_FROM_KEY_VAULT]`

**Staging (staging branch):**

- `NEXT_PUBLIC_ENVIRONMENT=staging`
- `NEXT_PUBLIC_API_BASE_URL=https://mock-tst-api.terencewaters.com`
- `NEXT_PUBLIC_CDN_BASE_URL=https://twmedia-cdn.azureedge.net`
- `NEXT_PUBLIC_API_KEY=[RETRIEVED_FROM_KEY_VAULT]`

**Production (master branch):**

- `NEXT_PUBLIC_ENVIRONMENT=production`
- `NEXT_PUBLIC_API_BASE_URL=https://api.terencewaters.com`
- `NEXT_PUBLIC_CDN_BASE_URL=https://twmedia-cdn.azureedge.net`
- `NEXT_PUBLIC_API_KEY=[RETRIEVED_FROM_KEY_VAULT]`

**Staging (staging branch):**

- `NEXT_PUBLIC_ENVIRONMENT=staging`
- `NEXT_PUBLIC_API_BASE_URL=https://mock-tst-api.terencewaters.com`
- `NEXT_PUBLIC_CDN_BASE_URL=https://twmedia-cdn.azureedge.net`
- `NEXT_PUBLIC_API_KEY=az-tw-STG-website-api-c524d484c1be7970774be759080d997d`

**Production (master branch):**

- `NEXT_PUBLIC_ENVIRONMENT=production`
- `NEXT_PUBLIC_API_BASE_URL=https://api.terencewaters.com`
- `NEXT_PUBLIC_CDN_BASE_URL=https://twmedia-cdn.azureedge.net`
- `NEXT_PUBLIC_API_KEY=az-tw-PROD-website-api-7070cafdb7559b163dce5b0d1c09f98c`

### 5. Local Development

- [x] **`.env.local`** file configured with development values
- [x] **API Key** matches Key Vault development secret

## 🚀 Deployment Flow

1. **Push to develop** → Deploys to development Static Web App with dev API key
2. **Push to staging** → Deploys to staging Static Web App with staging API key
3. **Push to master** → Deploys to production Static Web App with production API key

## 🔧 Workflow Features

- ✅ **Automatic Environment Detection**: Based on branch name
- ✅ **Secure Key Retrieval**: From Azure Key Vault
- ✅ **Environment-Specific URLs**: Different API endpoints per environment
- ✅ **Proper Secret Masking**: API keys are masked in logs
- ✅ **Error Handling**: Graceful fallbacks and logging
- ✅ **Pull Request Support**: Handles PR creation and cleanup

## 🧪 Testing Steps

1. **Add GitHub Secrets**: Add the 3 missing secrets to your repository
2. **Test Local Development**: Restart your dev server and verify API calls work
3. **Test Deployment**: Push to develop branch and monitor GitHub Actions
4. **Verify Environment Variables**: Check that the deployed app uses the correct API key
5. **Test All Branches**: Verify staging and production deployments work correctly

## 🔍 Troubleshooting

If the workflow fails:

1. Check GitHub Actions logs for specific error messages
2. Verify all GitHub secrets are set correctly
3. Confirm Key Vault permissions are properly configured
4. Test Azure CLI commands locally with the service principal

The workflow is now correctly configured to:

- Use your specific Key Vault secret names
- Deploy to your existing Static Web Apps
- Set the correct environment variables for each environment
- Retrieve API keys securely from Key Vault

# GitHub Actions Unified Workflow Migration

## 🎯 Overview

This unified workflow replaces the three separate workflow files and deploys to all environments based on the branch being pushed to.

## 📋 Required GitHub Secrets

Add these secrets to your GitHub repository settings:

### Azure Authentication

- `AZURE_CREDENTIALS` - Service principal credentials for Azure CLI
- `AZURE_SUBSCRIPTION_ID` - Your Azure subscription ID
- `AZURE_KEYVAULT_NAME` - Name of your Key Vault (e.g., `kv-tw-website-keys`)

### Static Web Apps Tokens (existing)

- `AZURE_STATIC_WEB_APPS_API_TOKEN_POLITE_STONE_0E6EEEA1E` - Production
- `AZURE_STATIC_WEB_APPS_API_TOKEN_VICTORIOUS_GRASS_0D4E9261E` - Staging
- `AZURE_STATIC_WEB_APPS_API_TOKEN_DELIGHTFUL_DUNE_0732BBE1E` - Development

## 🚀 How It Works

### Branch-Based Deployment

- **master** → Production environment
- **staging** → Staging environment
- **develop** → Development environment

### Environment Configuration

Each environment gets:

- Appropriate API base URL
- API key from Key Vault
- Correct Static Web App token
- Environment-specific build variables

### Key Vault Integration

- Automatically retrieves API keys from Azure Key Vault
- Masks sensitive values in logs
- Uses different keys per environment

## 📝 Migration Steps

### 1. Create Service Principal

```bash
# Create service principal for GitHub Actions
az ad sp create-for-rbac --name "github-actions-tw-website" \
  --role contributor \
  --scopes /subscriptions/{subscription-id}/resourceGroups/{resource-group} \
  --sdk-auth
```

### 2. Grant Key Vault Access

```bash
# Get the service principal app ID
APP_ID=$(az ad sp list --display-name "github-actions-tw-website" --query "[0].appId" -o tsv)

# Grant Key Vault Secrets User role
az role assignment create \
  --role "Key Vault Secrets User" \
  --assignee $APP_ID \
  --scope /subscriptions/{subscription-id}/resourceGroups/{resource-group}/providers/Microsoft.KeyVault/vaults/{vault-name}
```

### 3. Add GitHub Secrets

1. Go to your repository → Settings → Secrets and variables → Actions
2. Add the new secrets listed above
3. Test the workflow

### 4. Clean Up Old Workflows

After testing, you can delete:

- `.github/workflows/azure-static-web-apps-develop.yml`
- `.github/workflows/azure-static-web-apps-staging.yml`
- `.github/workflows/azure-static-web-apps-prod.yml`

## 🔧 Benefits

1. **Single Source of Truth**: One workflow file to maintain
2. **Consistent Deployments**: Same logic across all environments
3. **Secure**: API keys retrieved from Key Vault
4. **Flexible**: Easy to add new environments or modify configuration
5. **Auditable**: Clear logging of what's deployed where

## 🛠️ Customization

To modify environment URLs or add new environments, edit the "Determine Environment" step in the workflow file.

## 🔍 Troubleshooting

### Common Issues:

1. **Service Principal Permissions**: Ensure it has Contributor role on resource group
2. **Key Vault Access**: Verify the service principal has "Key Vault Secrets User" role
3. **Secret Names**: Make sure Key Vault secret names match the workflow
4. **Static Web App Tokens**: Verify the tokens are correct for each environment

### Debug Steps:

1. Check GitHub Actions logs for detailed error messages
2. Test Azure CLI commands locally with the same service principal
3. Verify Key Vault permissions in Azure Portal
4. Ensure all required secrets are set in GitHub repository settings

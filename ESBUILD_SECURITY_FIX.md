# Esbuild Security Fix

## Issue
Dependabot identified a security vulnerability in esbuild version 0.17.19:
- **CVE**: Affects esbuild <= 0.24.2
- **Severity**: Security vulnerability requiring upgrade to esbuild >= 0.25.0
- **Fix Required**: Upgrade to esbuild >= 0.25.0

## Root Cause
typed-scss-modules@8.1.1 constrains esbuild to version ^0.17.0, preventing automatic upgrade to the secure version >= 0.25.0.

## Solution Implemented
Added yarn resolution in `package.json` to override esbuild version constraint:

```json
"resolutions": {
  "esbuild": "^0.25.0"
}
```

This forces the installation of esbuild 0.25.9, which includes the security fix.

## Known Impact
- **Production builds**: Continue to work normally
- **Development workflow**: typed-scss-modules continues to function correctly with esbuild 0.25.9
- **Security**: Vulnerability is now resolved

## Verification
- esbuild version upgraded from 0.17.19 to 0.25.9
- `yarn audit` no longer reports esbuild vulnerabilities
- Production build process remains functional
- typed-scss-modules generation works correctly

## Future Considerations
When typed-scss-modules releases a version compatible with esbuild 0.25.x+ natively, this resolution can be removed and typed-scss-modules can be upgraded normally.
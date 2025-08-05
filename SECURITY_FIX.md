# Webpack Dev Server Security Fix

## Issue
Dependabot identified a security vulnerability in webpack-dev-server version 4.15.2:
- **CVE-2025-30360**: Source code may be stolen when accessing a malicious website with non-Chromium based browsers
- **Severity**: Moderate
- **Fix Required**: Upgrade to webpack-dev-server >= 5.2.1

## Root Cause
React Scripts 5.0.1 constrains webpack-dev-server to version ^4.6.0, but the security fix requires version >= 5.2.1.

## Solution Implemented
Added yarn resolution in `package.json` to override webpack-dev-server version:

```json
"resolutions": {
  "webpack-dev-server": "^5.2.1"
}
```

This forces the installation of webpack-dev-server 5.2.2, which includes the security fix.

## Known Impact
- **Production builds**: Continue to work normally
- **Development server**: May encounter API compatibility issues due to deprecated options in webpack-dev-server 5.x
- **Security**: Vulnerability CVE-2025-30360 is now resolved

## Verification
- webpack-dev-server version upgraded from 4.15.2 to 5.2.2
- `yarn audit` no longer reports the webpack-dev-server vulnerability
- Production build process remains functional

## Future Considerations
When React Scripts releases a version compatible with webpack-dev-server 5.x, this resolution can be removed and React Scripts can be upgraded normally.
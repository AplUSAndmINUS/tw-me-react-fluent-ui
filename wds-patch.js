// This file patches the webpack-dev-server configuration
// It's used to make react-scripts work with webpack-dev-server 5.x
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Find the webpack-dev-server config file in node_modules
const webpackDevServerConfigPath = require.resolve(
  'react-scripts/config/webpackDevServer.config'
);

// Check if the file exists
if (fs.existsSync(webpackDevServerConfigPath)) {
  // console.log(
    'Patching webpack-dev-server configuration for compatibility with version 5.x...'
  );

  // Read the original file content
  let content = fs.readFileSync(webpackDevServerConfigPath, 'utf8');

  // Check if the content contains onBeforeSetupMiddleware or onAfterSetupMiddleware
  const needsPatching =
    content.includes('onBeforeSetupMiddleware') ||
    content.includes('onAfterSetupMiddleware');

  if (needsPatching) {
    // Replace onBeforeSetupMiddleware and onAfterSetupMiddleware with setupMiddlewares
    let newContent = content;

    // Extract the content of onBeforeSetupMiddleware and onAfterSetupMiddleware
    const beforeMiddlewareRegex =
      /onBeforeSetupMiddleware\s*\(\s*devServer\s*\)\s*{([^}]*)}/s;
    const afterMiddlewareRegex =
      /onAfterSetupMiddleware\s*\(\s*devServer\s*\)\s*{([^}]*)}/s;

    const beforeMatch = content.match(beforeMiddlewareRegex);
    const afterMatch = content.match(afterMiddlewareRegex);

    const beforeCode = beforeMatch ? beforeMatch[1].trim() : '';
    const afterCode = afterMatch ? afterMatch[1].trim() : '';

    // Build the new setupMiddlewares function
    const setupMiddlewaresCode = `
    setupMiddlewares(middlewares, devServer) {
      // Code from onBeforeSetupMiddleware
      ${beforeCode}
      
      // Code from onAfterSetupMiddleware
      ${afterCode}
      
      return middlewares;
    },`;

    // Replace the section between onBeforeSetupMiddleware and the end of onAfterSetupMiddleware
    // Need to be careful with the regex to ensure proper formatting
    const beforeMiddlewarePos = content.indexOf('onBeforeSetupMiddleware');
    const afterMiddlewarePos = content.indexOf('onAfterSetupMiddleware');

    if (beforeMiddlewarePos !== -1 && afterMiddlewarePos !== -1) {
      // Find the closing bracket for onAfterSetupMiddleware
      let depth = 0;
      let endPos = afterMiddlewarePos;
      let inString = false;
      let stringChar = '';

      for (let i = afterMiddlewarePos; i < content.length; i++) {
        const char = content[i];

        // Handle string literals to avoid counting brackets inside strings
        if (
          (char === '"' || char === "'") &&
          (i === 0 || content[i - 1] !== '\\')
        ) {
          if (!inString) {
            inString = true;
            stringChar = char;
          } else if (stringChar === char) {
            inString = false;
          }
        }

        if (!inString) {
          if (char === '{') {
            depth++;
          } else if (char === '}') {
            depth--;
            if (depth === 0) {
              endPos = i + 1;
              break;
            }
          }
        }
      }

      // Extract the part before onBeforeSetupMiddleware
      const beforeSection = content.substring(0, beforeMiddlewarePos);
      // Extract the part after onAfterSetupMiddleware's closing bracket
      const afterSection = content.substring(endPos);

      // Combine the parts with our new setupMiddlewares function
      newContent = beforeSection + setupMiddlewaresCode + afterSection;
    }

    // Handle the https configuration if present
    if (newContent.includes('https: getHttpsConfig(),')) {
      newContent = newContent.replace(
        'https: getHttpsConfig(),',
        `server: {
      type: 'https',
      options: getHttpsConfig(),
    },`
      );
    }

    // Write the modified content back to a new file
    const patchedFilePath = path.join(
      __dirname,
      'patched-webpackDevServer.config.js'
    );
    fs.writeFileSync(patchedFilePath, newContent, 'utf8');
    // console.log(
      `Patched webpack-dev-server configuration saved to ${patchedFilePath}`
    );

    // Create a symbolic link to replace the original file (or copy if symlinking fails)
    try {
      // Backup the original file first
      const backupPath = `${webpackDevServerConfigPath}.bak`;
      if (!fs.existsSync(backupPath)) {
        fs.copyFileSync(webpackDevServerConfigPath, backupPath);
        // console.log(`Original configuration backed up to ${backupPath}`);
      }

      // Copy the patched file over the original
      fs.copyFileSync(patchedFilePath, webpackDevServerConfigPath);
      // console.log('Patched webpack-dev-server configuration has been applied');
    } catch (error) {
      // console.error('Failed to apply patch:', error);
      process.exit(1);
    }
  } else {
    // console.log(
      'Webpack dev server configuration appears to be already compatible with version 5.x'
    );
  }
} else {
  // console.error(
    `Could not find webpack-dev-server config at ${webpackDevServerConfigPath}`
  );
  process.exit(1);
}

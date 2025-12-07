/* config-overrides.js */

/**
 * This configuration file enables webpack-dev-server 5.x compatibility with react-scripts 5.0.1
 * The main fixes include:
 * 1. Converting onBeforeSetupMiddleware/onAfterSetupMiddleware to setupMiddlewares
 * 2. Moving https configuration to the server property
 * 3. Ensuring proper handling of middleware functions
 */

// Minimal configuration as the main patching is done in wds-patch.js
module.exports = {
  // Override webpack configuration (no changes needed here)
  webpack: function (config, env) {
    return config;
  },

  // Override devServer configuration as a fallback to the patching
  devServer: function (configFunction) {
    return function (proxy, allowedHost) {
      // Get the config from react-scripts
      const config = configFunction(proxy, allowedHost);

      // No proxy configuration needed - using environment-based endpoints

      // Ensure setupMiddlewares exists and handles the middleware properly
      if (!config.setupMiddlewares) {
        const beforeMiddleware = config.onBeforeSetupMiddleware;
        const afterMiddleware = config.onAfterSetupMiddleware;

        config.setupMiddlewares = (middlewares, devServer) => {
          // Run before middleware if it exists
          if (beforeMiddleware) {
            beforeMiddleware(devServer);
          }

          // Run after middleware if it exists
          if (afterMiddleware) {
            afterMiddleware(devServer);
          }

          return middlewares;
        };

        // Clean up deprecated properties
        delete config.onBeforeSetupMiddleware;
        delete config.onAfterSetupMiddleware;
      }

      // Convert https to server.https format for webpack-dev-server 5.x
      if (config.https) {
        if (!config.server) {
          config.server = {};
        }
        config.server.type = 'https';
        if (typeof config.https === 'object') {
          config.server.options = config.https;
        }
        delete config.https;
      }

      return config;
    };
  },
};

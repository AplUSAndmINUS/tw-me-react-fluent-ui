// create-wds-config.js
// This script creates a custom webpack-dev-server configuration that works with webpack-dev-server 5.x
const fs = require('fs');
const path = require('path');

// Create the custom webpack-dev-server configuration file
const content = `// @remove-on-eject-begin
/**
 * Copyright (c) 2015-present, Facebook, Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
// @remove-on-eject-end
'use strict';

const fs = require('fs');
const evalSourceMapMiddleware = require('react-dev-utils/evalSourceMapMiddleware');
const noopServiceWorkerMiddleware = require('react-dev-utils/noopServiceWorkerMiddleware');
const ignoredFiles = require('react-dev-utils/ignoredFiles');
const redirectServedPath = require('react-dev-utils/redirectServedPathMiddleware');
const paths = require('./paths');
const getHttpsConfig = require('./getHttpsConfig');

const host = process.env.HOST || '0.0.0.0';
const sockHost = process.env.WDS_SOCKET_HOST;
const sockPath = process.env.WDS_SOCKET_PATH; // default: '/ws'
const sockPort = process.env.WDS_SOCKET_PORT;

module.exports = function (proxy, allowedHost) {
  const disableFirewall =
    !proxy || process.env.DANGEROUSLY_DISABLE_HOST_CHECK === 'true';
  return {
    allowedHosts: disableFirewall ? 'all' : [allowedHost],
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': '*',
      'Access-Control-Allow-Headers': '*',
    },
    compress: true,
    static: {
      directory: paths.appPublic,
      publicPath: [paths.publicUrlOrPath],
      watch: {
        ignored: ignoredFiles(paths.appSrc),
      },
    },
    client: {
      webSocketURL: {
        hostname: sockHost,
        pathname: sockPath,
        port: sockPort,
      },
      overlay: {
        errors: true,
        warnings: false,
      },
    },
    devMiddleware: {
      publicPath: paths.publicUrlOrPath.slice(0, -1),
    },
    server: process.env.HTTPS === 'true' ? {
      type: 'https',
      options: getHttpsConfig() || {},
    } : {},
    host,
    historyApiFallback: {
      disableDotRule: true,
      index: paths.publicUrlOrPath,
    },
    proxy,
    setupMiddlewares(middlewares, devServer) {
      // Code from onBeforeSetupMiddleware
      devServer.app.use(evalSourceMapMiddleware(devServer));

      if (fs.existsSync(paths.proxySetup)) {
        require(paths.proxySetup)(devServer.app);
      }
      
      // Code from onAfterSetupMiddleware
      devServer.app.use(redirectServedPath(paths.publicUrlOrPath));
      devServer.app.use(noopServiceWorkerMiddleware(paths.publicUrlOrPath));
      
      return middlewares;
    }
  };
};
`;

// Find the webpack-dev-server config file in node_modules
try {
  const webpackDevServerConfigPath = require.resolve(
    'react-scripts/config/webpackDevServer.config'
  );

  // Backup the original file if not already backed up
  const backupPath = `${webpackDevServerConfigPath}.bak`;
  if (!fs.existsSync(backupPath)) {
    fs.copyFileSync(webpackDevServerConfigPath, backupPath);
    // console.log(`Original configuration backed up to ${backupPath}`);
  }

  // Write the custom configuration
  fs.writeFileSync(webpackDevServerConfigPath, content, 'utf8');
  // console.log(
  //   `Custom webpack-dev-server configuration has been applied to ${webpackDevServerConfigPath}`
  // );
} catch (error) {
  // console.error('Failed to apply webpack-dev-server configuration:', error);
  process.exit(1);
}

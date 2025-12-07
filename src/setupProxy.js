/**
 * setupProxy.js
 *
 * No proxy needed - contact form detects localhost and uses direct URLs
 * On localhost: http://localhost:7071/api/smtp
 * On deployed sites: /api/smtp (relative path)
 */

module.exports = function (app) {
  // No proxy configuration needed - using environment-based endpoints
};

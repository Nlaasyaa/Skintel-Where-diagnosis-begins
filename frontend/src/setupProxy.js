// src/setupProxy.js

const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  app.use(
    // This will proxy ALL requests starting with '/api' 
    // to your backend server running on port 3001.
    '/api', 
    createProxyMiddleware({
      target: 'http://localhost:3001', 
      changeOrigin: true,
    })
  );
};
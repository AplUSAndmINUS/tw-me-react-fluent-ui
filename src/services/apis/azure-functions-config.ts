import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const baseURL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:9278/api';
const apiKey = process.env.REACT_APP_X_API_ENVIRONMENT_KEY;

// Create an Axios instance for Azure Functions
const azureFunctionsApi = axios.create({
  baseURL: baseURL,
  timeout: 10000,
});

// Request interceptor to attach the X-API-Key to requests
azureFunctionsApi.interceptors.request.use(
  (config) => {
    if (apiKey) {
      config.headers['X-API-Key'] = apiKey;
    }
    config.headers['Content-Type'] = 'application/json';
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
azureFunctionsApi.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      console.error('Unauthorized access - check API key');
    } else if (error.response?.status === 403) {
      console.error('Forbidden - insufficient permissions');
    } else if (error.response?.status >= 500) {
      console.error('Server error:', error.response?.data?.message || error.message);
    }
    return Promise.reject(error);
  }
);

export default azureFunctionsApi;
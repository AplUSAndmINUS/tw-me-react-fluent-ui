import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();
const initialToken = process.env.REACT_APP_BEARER_TOKEN;

// Helper function to get the token from local storage
const getToken = () => {
  if (!localStorage.getItem('token') && initialToken) {
    localStorage.setItem('token', initialToken);
  }
  return localStorage.getItem('token');
};

// Helper function to set the token in local storage
const setToken = (token: string) => {
  localStorage.setItem('token', token);
};

// Helper function to get the refresh token from local storage
const getRefreshToken = () => {
  return localStorage.getItem('refreshToken');
};

// Helper function to set the refresh token in local storage
const setRefreshToken = (refreshToken: string) => {
  localStorage.setItem('refreshToken', refreshToken);
};

// Create an Axios instance
const api = axios.create({
  baseURL: 'http://localhost:9278/api',
});

// Request interceptor to attach the token to requests
api.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle token refresh
api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;
    if (error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const refreshToken = getRefreshToken();
        const response = await axios.post(
          'http://localhost:9278/api/refresh-token',
          { token: refreshToken }
        );
        const newToken = response.data.token;
        setToken(newToken);
        originalRequest.headers['Authorization'] = `Bearer ${newToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        console.error('Token refresh failed:', refreshError);
        // Handle token refresh failure (e.g., redirect to login)
      }
    }
    return Promise.reject(error);
  }
);

export default api;
export { setToken, setRefreshToken };

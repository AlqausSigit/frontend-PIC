import axios from 'axios';
import { API_BASE_URL } from '@/config/apiMode';

const getBaseUrl = () => {
  try {
    const config = JSON.parse(localStorage.getItem('atlas_config'));
    return config?.apiEndpoint || API_BASE_URL;
  } catch (e) {
    return API_BASE_URL;
  }
};

const axiosInstance = axios.create({
  baseURL: getBaseUrl(),
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
});

// Interceptor to attach auth tokens in headers
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('atlas_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor to handle common errors like 401 Unauthorized
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('atlas_token');
      // Redirect to login
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;

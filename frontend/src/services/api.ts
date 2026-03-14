
import axios, { AxiosError, AxiosRequestHeaders } from 'axios';
import { getToken } from '@/src/services/tokenStorage';
import { API_BASE_URL } from '@/src/config/api';

const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

let unauthorizedHandler: (() => void) | null = null;

export const setUnauthorizedHandler = (handler: (() => void) | null) => {
  unauthorizedHandler = handler;
};

api.interceptors.request.use(async (config) => {
  const token = await getToken();
  if (token) {
    const headers = config.headers ?? {};
    if ('set' in headers && typeof headers.set === 'function') {
      headers.set('Authorization', `Bearer ${token}`);
    } else {
      (headers as AxiosRequestHeaders).Authorization = `Bearer ${token}`;
    }
    config.headers = headers;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const status = error.response?.status;
    if (status === 401 && unauthorizedHandler) {
      unauthorizedHandler();
    }
    // Enhanced error logging
    // eslint-disable-next-line no-console
    console.error('API Error:', {
      url: error.config?.url,
      method: error.config?.method,
      baseURL: error.config?.baseURL,
      message: error.message,
    });
    return Promise.reject(error);
  },
);

export const isUnauthorizedError = (error: unknown) => {
  if (!axios.isAxiosError(error)) {
    return false;
  }
  return error.response?.status === 401;
};

export const getApiErrorMessage = (error: unknown) => {
  if (!axios.isAxiosError(error)) {
    return 'Something went wrong. Please try again.';
  }

  if (error.code === 'ECONNABORTED') {
    return 'Request timed out. Please try again.';
  }

  if (!error.response) {
    return 'Network error. Check your connection and try again.';
  }

  const data = error.response.data as { message?: string } | undefined;
  if (data?.message) {
    return data.message;
  }

  if (error.response.status >= 500) {
    return 'Server error. Please retry in a moment.';
  }

  return 'Request failed. Please try again.';
};

export default api;

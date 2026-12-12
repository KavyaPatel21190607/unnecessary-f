
import axios from 'axios';

let inMemoryToken = null;
let refreshPromise = null;
let isRedirecting = false;

export function setInMemoryToken(token) {
  inMemoryToken = token;
}

export function getInMemoryToken() {
  return inMemoryToken;
}

const API_URL = (
  import.meta.env.VITE_API_URL ||
  'https://unnecessary-project-production.up.railway.app'
).replace(/\/+$/, '');

export const api = axios.create({
  baseURL: `${API_URL}/api`,
  timeout: 15000,
  withCredentials: true
});

// Separate Axios instance for refreshing tokens.
const refreshClient = axios.create({
  baseURL: `${API_URL}/api`,
  timeout: 15000,
  withCredentials: true
});

api.interceptors.request.use(
  (config) => {
    if (inMemoryToken) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${inMemoryToken}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const original = error.config;

    if (
      error.response?.status !== 401 ||
      !original ||
      original._retry ||
      original.url?.includes('/auth/refresh')
    ) {
      return Promise.reject(error);
    }

    original._retry = true;

    try {
      // Reuse an existing refresh request if one is running.
      if (!refreshPromise) {
        refreshPromise = refreshClient
          .post('/auth/refresh')
          .then(({ data }) => {
            if (!data?.accessToken) {
              throw new Error('Invalid refresh response');
            }

            setInMemoryToken(data.accessToken);
            return data.accessToken;
          })
          .finally(() => {
            refreshPromise = null;
          });
      }

      const newToken = await refreshPromise;

      original.headers = original.headers || {};
      original.headers.Authorization = `Bearer ${newToken}`;

      return api(original);

    } catch (refreshError) {
      setInMemoryToken(null);

      if (!isRedirecting) {
        isRedirecting = true;

        localStorage.removeItem('secureguard.user');
        localStorage.removeItem('secureguard.accessToken');

        window.location.replace('/login');
      }

      return Promise.reject(refreshError);
    }
  }
);

import axios from 'axios';

let inMemoryToken = null;

export function setInMemoryToken(token) {
  inMemoryToken = token;
}

export function getInMemoryToken() {
  return inMemoryToken;
}

export const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL || 'https://unnecessary-project-production.up.railway.app'}/api`,
  timeout: 15000,
  withCredentials: true
});

api.interceptors.request.use((config) => {
  if (inMemoryToken) config.headers.Authorization = `Bearer ${inMemoryToken}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;
    if (error.response?.status === 401 && !original?._retry) {
      original._retry = true;
      try {
        const { data } = await axios.post(
          `${import.meta.env.VITE_API_URL || 'https://unnecessary-project-production.up.railway.app'}/api/auth/refresh`,
          {},
          { withCredentials: true }
        );
        setInMemoryToken(data.accessToken);
        original.headers.Authorization = `Bearer ${data.accessToken}`;
        return api(original);
      } catch (err) {
        setInMemoryToken(null);
        localStorage.removeItem('secureguard.user');
        localStorage.removeItem('secureguard.accessToken');
        localStorage.removeItem('secureguard.refreshToken');
        window.location.href = '/login';
      }
    }
    throw error;
  }
);


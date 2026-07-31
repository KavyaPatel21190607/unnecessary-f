import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api, setInMemoryToken } from '../api/client.js';
import { disconnectSocket } from '../api/socket.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('secureguard.user') || 'null'));
  const [loading, setLoading] = useState(Boolean(user));

  useEffect(() => {
    async function initAuth() {
      if (user) {
        try {
          const { data } = await api.post('/auth/refresh', {});
          setInMemoryToken(data.accessToken);
        } catch (err) {
          localStorage.removeItem('secureguard.user');
          setUser(null);
          setInMemoryToken(null);
        }
      }
      setLoading(false);
    }
    initAuth();
  }, []);

  async function login(values) {
    const { data } = await api.post('/auth/login', values);
    persist(data);
  }

  async function register(values) {
    const { data } = await api.post('/auth/register', values);
    persist(data);
  }

  function persist(data) {
    localStorage.setItem('secureguard.user', JSON.stringify(data.user));
    setInMemoryToken(data.accessToken);
    setUser(data.user);
  }

  async function logout() {
    try {
      await api.post('/auth/logout');
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      localStorage.removeItem('secureguard.user');
      setInMemoryToken(null);
      disconnectSocket();
      setUser(null);
    }
  }

  const value = useMemo(() => ({ user, isAuthed: Boolean(user), login, register, logout }), [user]);
  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

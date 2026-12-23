import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../api';

const AuthContext = createContext(null);
const TOKEN_KEY = 'auth_token';

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(localStorage.getItem(TOKEN_KEY)));
  const [sessionMessage, setSessionMessage] = useState('');

  useEffect(() => {
    function syncAcrossTabs(event) {
      if (event.key !== TOKEN_KEY) return;
      const next = event.newValue;
      setToken(next);
      if (!next) {
        setUser(null);
        setSessionMessage('');
      }
    }

    function checkOnPageShow(event) {
      if (!event.persisted) return;
      if (!localStorage.getItem(TOKEN_KEY)) {
        setToken(null);
        setUser(null);
      }
    }

    window.addEventListener('storage', syncAcrossTabs);
    window.addEventListener('pageshow', checkOnPageShow);
    return () => {
      window.removeEventListener('storage', syncAcrossTabs);
      window.removeEventListener('pageshow', checkOnPageShow);
    };
  }, []);

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    let active = true;

    async function restore() {
      try {
        const data = await api.me(token);
        if (active) setUser(data.user);
      } catch (err) {
        // A 401 means the token really is no good. Anything else (the free host
        // waking up, a dropped connection) gets one retry before we log out.
        if (err.status === 401) {
          if (!active) return;
          localStorage.removeItem(TOKEN_KEY);
          setToken(null);
          setUser(null);
          setSessionMessage(err.message);
          return;
        }
        await new Promise((resolve) => setTimeout(resolve, 2500));
        try {
          const data = await api.me(token);
          if (active) setUser(data.user);
        } catch (retryErr) {
          if (!active) return;
          localStorage.removeItem(TOKEN_KEY);
          setToken(null);
          setUser(null);
          setSessionMessage(
            retryErr.status === 401
              ? retryErr.message
              : 'Could not reach the server. Please check your connection and log in again.'
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    restore();

    return () => {
      active = false;
    };
  }, [token]);

  function storeSession(data) {
    localStorage.setItem(TOKEN_KEY, data.token);
    setToken(data.token);
    setUser(data.user);
    setSessionMessage('');
  }

  async function login(email, password) {
    const data = await api.login({ email, password });
    storeSession(data);
  }

  async function signup(name, email, password) {
    const data = await api.signup({ name, email, password });
    storeSession(data);
  }

  async function logout() {
    try {
      if (token) await api.logout(token);
    } catch (err) {
      // the token is dropped on the client either way
    }
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setUser(null);
    setSessionMessage('');
  }

  return (
    <AuthContext.Provider
      value={{ token, user, loading, login, signup, logout, sessionMessage, setSessionMessage }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

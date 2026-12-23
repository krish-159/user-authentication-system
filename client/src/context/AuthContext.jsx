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
    if (!token) {
      setLoading(false);
      return;
    }

    let active = true;
    api
      .me(token)
      .then((data) => {
        if (active) setUser(data.user);
      })
      .catch((err) => {
        if (!active) return;
        localStorage.removeItem(TOKEN_KEY);
        setToken(null);
        setUser(null);
        if (err.status === 401) setSessionMessage(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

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

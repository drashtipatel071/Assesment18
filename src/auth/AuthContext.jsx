import { createContext, useContext, useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';
import { getToken, setToken, removeToken } from '../utils/token';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = getToken();
    if (token) {
      try {
        const decoded = jwtDecode(token);
        // Ensure token has a role, otherwise it might be an old token from another project
        if (!decoded || !decoded.role) {
          throw new Error('Token missing required role claim');
        }
        setUser(decoded);
        setIsAuthenticated(true);
      } catch (err) {
        console.error('Invalid token', err);
        removeToken();
        setUser(null);
        setIsAuthenticated(false);
      }
    }
  }, []);

  const login = (token) => {
    setToken(token);
    try {
      const decoded = jwtDecode(token);
      setUser(decoded);
      setIsAuthenticated(true);
    } catch (err) {
      console.error('Login failed to decode token', err);
    }
  };

  const logout = () => {
    removeToken();
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

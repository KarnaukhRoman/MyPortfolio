import { createContext, useContext, useState, useMemo } from 'react';
import { getUserFromToken } from '../utils/jwtUtils';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [accessToken, setAccessToken] = useState(() => localStorage.getItem('token'));
  const [refreshToken, setRefreshToken] = useState(() => localStorage.getItem('refresh_token'));

  const login = (access, refresh) => {
    setAccessToken(access);
    setRefreshToken(refresh);
    localStorage.setItem('token', access);
    localStorage.setItem('refresh_token', refresh);
  };

  const logout = () => {
    setAccessToken(null);
    setRefreshToken(null);
    localStorage.removeItem('token');
    localStorage.removeItem('refresh_token');
  };

  // Получаем данные пользователя из токена
  const user = useMemo(() => {
    return getUserFromToken(accessToken);
  }, [accessToken]);

  return (
    <AuthContext.Provider value={{ 
      accessToken, 
      refreshToken, 
      login, 
      logout, 
      isAuthenticated: !!accessToken,
      isLoggedIn: !!accessToken,
      user
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext); 
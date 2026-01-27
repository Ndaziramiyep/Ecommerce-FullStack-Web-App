import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { getAuthToken, removeAuthToken, userAPI } from '../services/api';
import { useNotification } from './NotificationContext';

interface User {
  id: string;
  email: string;
  role: string;
}

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  login: (token: string) => void;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const { addNotification } = useNotification();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getAuthToken();
    if (token) {
      setIsAuthenticated(true);
      userAPI.getProfile()
        .then(setUser)
        .catch(() => {
          removeAuthToken();
          setIsAuthenticated(false);
          addNotification('Session expired. Please login again.', 'info');
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [addNotification]);

  const login = (token: string) => {
    setIsAuthenticated(true);
    userAPI.getProfile().then(setUser).catch(console.error);
  };

  const logout = async () => {
    try {
      await userAPI.logout();
      addNotification('Logged out successfully', 'success');
    } catch (error) {
      addNotification('Logout failed', 'error');
    } finally {
      removeAuthToken();
      setIsAuthenticated(false);
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
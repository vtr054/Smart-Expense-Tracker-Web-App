const { createContext, useState, useEffect, useContext } = require('react');
const { api } = require('../services/api');

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check token integrity on application boot
  useEffect(() => {
    const loadUser = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const res = await api.get('/auth/me');
          if (res.success) {
            setUser(res.user);
          } else {
            localStorage.removeItem('token');
          }
        } catch (error) {
          console.error('Session boot validation failed:', error.message);
          localStorage.removeItem('token');
        }
      }
      setLoading(false);
    };

    loadUser();
  }, []);

  // Login handler
  const login = async (email, password) => {
    setLoading(true);
    try {
      const res = await api.post('/auth/login', { email, password });
      if (res.success && res.user.token) {
        localStorage.setItem('token', res.user.token);
        setUser({
          _id: res.user._id,
          name: res.user.name,
          email: res.user.email
        });
        return { success: true };
      } else {
        throw new Error(res.message || 'Login failed');
      }
    } catch (error) {
      setUser(null);
      localStorage.removeItem('token');
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  // Register handler
  const register = async (name, email, password) => {
    setLoading(true);
    try {
      const res = await api.post('/auth/register', { name, email, password });
      if (res.success && res.user.token) {
        localStorage.setItem('token', res.user.token);
        setUser({
          _id: res.user._id,
          name: res.user.name,
          email: res.user.email
        });
        return { success: true };
      } else {
        throw new Error(res.message || 'Registration failed');
      }
    } catch (error) {
      setUser(null);
      localStorage.removeItem('token');
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  // Logout handler
  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  const val = {
    user,
    loading,
    isAuthenticated: !!user,
    login,
    register,
    logout
  };

  return (
    <AuthContext.Provider value={val}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return context;
};

import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for saved token and restore session
    const token = localStorage.getItem('token');
    if (token) {
      // For demo, we'll create a basic user object
      setUser({ id: 1, name: 'User', email: 'user@example.com' });
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    try {
      // Here you would typically make an API call to your backend
      // For demo, we'll simulate an API call
      const response = await new Promise((resolve) => 
        setTimeout(() => resolve({ 
          user: { id: 1, email, name: email.split('@')[0] },
          token: 'dummy-jwt-token'
        }), 1000)
      );
      
      localStorage.setItem('token', response.token);
      setUser(response.user);
      return true;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const signup = async (email, password) => {
    setLoading(true);
    try {
      // Here you would typically make an API call to your backend
      const response = await new Promise((resolve) => 
        setTimeout(() => resolve({ 
          user: { id: 1, email, name: email.split('@')[0] },
          token: 'dummy-jwt-token'
        }), 1000)
      );
      
      localStorage.setItem('token', response.token);
      setUser(response.user);
      return true;
    } catch (error) {
      console.error('Signup error:', error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

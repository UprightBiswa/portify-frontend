import React, { useState } from 'react';
import LoginScreen from '../components/LoginScreen';
import AdminLayout from '../components/AdminLayout';
import { ThemeProvider } from '../components/ThemeContext';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  const handleLogin = (email: string, password: string) => {
    // Mock login - in real app this would call an API
    if (email && password) {
      setUser({ email, name: email.split('@')[0] });
      setIsAuthenticated(true);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <ThemeProvider>
      {!isAuthenticated ? (
        <LoginScreen onLogin={handleLogin} />
      ) : (
        <AdminLayout user={user} onLogout={handleLogout} />
      )}
    </ThemeProvider>
  );
}
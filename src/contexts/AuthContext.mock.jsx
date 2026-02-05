import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

// Simulação de autenticação - APENAS PARA DESENVOLVIMENTO
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Carregar usuário do localStorage se existir
    const savedUser = localStorage.getItem('mock_user');
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setUser(userData);
      setRoles(userData.roles || []);
    }
  }, []);

  const hasRole = (role) => {
    return roles.includes(role);
  };

  const hasAnyRole = (rolesList) => {
    return rolesList.some(role => roles.includes(role));
  };

  const isAdmin = () => {
    return hasAnyRole(['coordenador_lean', 'gerente_lean']);
  };

  const isKPO = () => {
    return hasRole('kpo');
  };

  const isRegularEmployee = () => {
    return !isAdmin() && !isKPO();
  };

  const login = (userData) => {
    setUser(userData);
    setRoles(userData.roles || []);
    localStorage.setItem('mock_user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    setRoles([]);
    localStorage.removeItem('mock_user');
  };

  const value = {
    initialized: true,
    authenticated: !!user,
    user,
    roles,
    loading,
    hasRole,
    hasAnyRole,
    isAdmin,
    isKPO,
    isRegularEmployee,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

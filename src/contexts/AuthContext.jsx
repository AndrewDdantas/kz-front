import { createContext, useContext, useState, useEffect } from 'react';
import { useKeycloak } from '@react-keycloak/web';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const { keycloak, initialized } = useKeycloak();
  const [user, setUser] = useState(null);
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (initialized && keycloak.authenticated) {
      // Obter informações do usuário
      keycloak.loadUserInfo().then((userInfo) => {
        setUser(userInfo);
      });

      // Obter roles
      const userRoles = keycloak.tokenParsed?.realm_access?.roles || [];
      const clientRoles = keycloak.tokenParsed?.resource_access?.['melhoria-continua-frontend']?.roles || [];
      setRoles([...userRoles, ...clientRoles]);

      setLoading(false);
    } else if (initialized) {
      setLoading(false);
    }
  }, [initialized, keycloak.authenticated]);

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

  const login = () => {
    keycloak.login();
  };

  const logout = () => {
    keycloak.logout();
  };

  const value = {
    keycloak,
    initialized,
    authenticated: keycloak.authenticated,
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

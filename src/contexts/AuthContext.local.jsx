import { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api.local';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    // Verificar se há token salvo e validar
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    
    if (token && savedUser) {
      setUser(JSON.parse(savedUser));
      setAuthenticated(true);
      
      // Validar token com o backend
      authAPI.getMe()
        .then(response => {
          setUser(response.data);
          localStorage.setItem('user', JSON.stringify(response.data));
        })
        .catch(() => {
          // Token inválido
          logout();
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (matricula, senha) => {
    try {
      const response = await authAPI.login(matricula, senha);
      const { access_token, user: userData } = response.data;
      
      localStorage.setItem('token', access_token);
      localStorage.setItem('user', JSON.stringify(userData));
      
      setUser(userData);
      setAuthenticated(true);
      
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.detail || 'Erro ao fazer login' 
      };
    }
  };

  const register = async (data) => {
    try {
      const response = await authAPI.register(data);
      return { success: true, user: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.detail || 'Erro ao registrar' 
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setAuthenticated(false);
  };

  const updateProfile = async (data) => {
    try {
      const response = await authAPI.updateMe(data);
      setUser(response.data);
      localStorage.setItem('user', JSON.stringify(response.data));
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.detail || 'Erro ao atualizar perfil' 
      };
    }
  };

  const changePassword = async (senhaAtual, senhaNova) => {
    try {
      await authAPI.changePassword(senhaAtual, senhaNova);
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.detail || 'Erro ao alterar senha' 
      };
    }
  };

  // Funções de verificação de permissões
  const isKPO = () => {
    return user?.tipo?.toUpperCase() === 'KPO';
  };

  const isRegularEmployee = () => {
    return user?.tipo?.toUpperCase() === 'REGULAR';
  };

  const isGestor = () => {
    return user?.tipo?.toUpperCase() === 'GESTOR';
  };

  const hasRole = (role) => {
    if (role === 'gestor') return isGestor();
    if (role === 'kpo') return isKPO();
    if (role === 'regular') return isRegularEmployee();
    return false;
  };

  const value = {
    user,
    authenticated,
    loading,
    login,
    logout,
    register,
    updateProfile,
    changePassword,
    isKPO,
    isRegularEmployee,
    isGestor,
    hasRole,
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

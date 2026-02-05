import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para adicionar o token em todas as requisições
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para tratar erros de autenticação
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token inválido ou expirado - fazer logout
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Autenticação
export const authAPI = {
  login: (matricula, senha) => 
    api.post('/auth/login', { matricula, senha }),
  
  register: (data) => 
    api.post('/auth/register', data),
  
  getMe: () => 
    api.get('/auth/me'),
  
  updateMe: (data) => 
    api.put('/auth/me', null, { params: data }),
  
  changePassword: (senha_atual, senha_nova) => 
    api.post('/auth/change-password', { senha_atual, senha_nova }),
};

// Funcionários
export const funcionariosAPI = {
  listar: (params = {}) => api.get('/funcionarios', { params }),
  obter: (id) => api.get(`/funcionarios/${id}`),
  criar: (data) => api.post('/funcionarios', data),
  atualizar: (id, data) => api.put(`/funcionarios/${id}`, data),
  excluir: (id) => api.delete(`/funcionarios/${id}`),
};

// Treinamentos Yellow Belt
export const treinamentosAPI = {
  listar: (params = {}) => api.get('/treinamentos', { params }),
  obter: (id) => api.get(`/treinamentos/${id}`),
  criar: (data) => api.post('/treinamentos', data),
  atualizar: (id, data) => api.put(`/treinamentos/${id}`, data),
  excluir: (id) => api.delete(`/treinamentos/${id}`),
};

// Kaizens
export const kaizensAPI = {
  listar: (params = {}) => api.get('/kaizens', { params }),
  obter: (id) => api.get(`/kaizens/${id}`),
  criar: (data) => api.post('/kaizens', data),
  atualizar: (id, data) => api.put(`/kaizens/${id}`, data),
  excluir: (id) => api.delete(`/kaizens/${id}`),
};

// Magaleans
export const magaleansAPI = {
  listar: (params = {}) => api.get('/magaleans', { params }),
  obter: (id) => api.get(`/magaleans/${id}`),
  criar: (data) => api.post('/magaleans', data),
  atualizar: (id, data) => api.put(`/magaleans/${id}`, data),
  excluir: (id) => api.delete(`/magaleans/${id}`),
};

// KPOs
export const kpoAPI = {
  dashboard: () => api.get('/kpo/dashboard'),
  metas: () => api.get('/kpo/metas'),
  criarMeta: (data) => api.post('/kpo/metas', data),
  atualizarMeta: (id, data) => api.put(`/kpo/metas/${id}`, data),
};

// Meus Dados
export const meuAPI = {
  obterDados: () => api.get('/meu/perfil'),
  obterTreinamentos: () => api.get('/meu/treinamentos'),
  obterKaizens: () => api.get('/meu/kaizens'),
  obterMagaleans: () => api.get('/meu/magaleans'),
  obterCertificacoes: () => api.get('/meu/certificacoes'),
  obterEstatisticas: () => api.get('/meu/estatisticas'),
  
  // Aliases para compatibilidade
  kaizens: () => api.get('/meu/kaizens'),
  magaleans: () => api.get('/meu/magaleans'),
  certificacoes: () => api.get('/meu/certificacoes'),
  estatisticas: () => api.get('/meu/estatisticas'),
};

export default api;

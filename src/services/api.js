import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para adicionar o token em todas as requisições
export const setupInterceptors = (keycloak) => {
  api.interceptors.request.use(
    async (config) => {
      if (keycloak.authenticated) {
        // Atualizar token se necessário
        await keycloak.updateToken(30);
        config.headers.Authorization = `Bearer ${keycloak.token}`;
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  api.interceptors.response.use(
    (response) => response,
    async (error) => {
      if (error.response?.status === 401) {
        // Token expirado, tentar refresh
        try {
          await keycloak.updateToken(-1);
          error.config.headers.Authorization = `Bearer ${keycloak.token}`;
          return api.request(error.config);
        } catch (refreshError) {
          keycloak.logout();
          return Promise.reject(refreshError);
        }
      }
      return Promise.reject(error);
    }
  );
};

// Funcionários
export const funcionariosAPI = {
  listar: (params = {}) => api.get('/funcionarios', { params }),
  obter: (id) => api.get(`/funcionarios/${id}`),
  criar: (data) => api.post('/funcionarios', data),
  atualizar: (id, data) => api.put(`/funcionarios/${id}`, data),
  deletar: (id) => api.delete(`/funcionarios/${id}`),
};

// Treinamentos Yellow Belt
export const treinamentosAPI = {
  listar: () => api.get('/treinamentos/yellowbelt'),
  obter: (id) => api.get(`/treinamentos/yellowbelt/${id}`),
  criar: (data) => api.post('/treinamentos/yellowbelt', data),
  atualizar: (id, data) => api.put(`/treinamentos/yellowbelt/${id}`, data),
};

// Kaizens
export const kaizensAPI = {
  listar: () => api.get('/treinamentos/kaizen'),
  obter: (id) => api.get(`/treinamentos/kaizen/${id}`),
  criar: (data) => api.post('/treinamentos/kaizen', data),
  atualizar: (id, data) => api.put(`/treinamentos/kaizen/${id}`, data),
};

// Magaleans
export const magaleansAPI = {
  listar: () => api.get('/treinamentos/magalean'),
  obter: (id) => api.get(`/treinamentos/magalean/${id}`),
  criar: (data) => api.post('/treinamentos/magalean', data),
  atualizar: (id, data) => api.put(`/treinamentos/magalean/${id}`, data),
};

// Certificações
export const certificacoesAPI = {
  listar: () => api.get('/treinamentos/certificacao'),
  criar: (data) => api.post('/treinamentos/certificacao', data),
};

// KPO e Metas
export const kpoAPI = {
  listarMetas: (params = {}) => api.get('/kpo/metas', { params }),
  criarMeta: (data) => api.post('/kpo/metas', data),
  atualizarProgresso: (metaId) => api.put(`/kpo/metas/${metaId}/atualizar-progresso`),
  dashboard: (params = {}) => api.get('/kpo/dashboard', { params }),
  dashboardKPO: (kpoId, params = {}) => api.get(`/kpo/dashboard/${kpoId}`, { params }),
};

// Meus Dados (para funcionários regulares)
export const meuAPI = {
  perfil: () => api.get('/meu/perfil'),
  kaizens: () => api.get('/meu/kaizens'),
  magaleans: () => api.get('/meu/magaleans'),
  certificacoes: () => api.get('/meu/certificacoes'),
  estatisticas: () => api.get('/meu/estatisticas'),
};

// Auth
export const authAPI = {
  me: () => api.get('/auth/me'),
};

export default api;

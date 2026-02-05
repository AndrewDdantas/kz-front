import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext.local';
import gestorAPI from '../services/api.local';
import '../styles/gestor.css';

export default function DashboardGestor() {
  const { isGestor } = useAuth();
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isGestor()) {
      return;
    }
    
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      setLoading(true);
      const response = await gestorAPI.get('/gestor/dashboard');
      setDashboard(response.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.detail || 'Erro ao carregar dashboard');
      console.error('Erro ao carregar dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  if (!isGestor()) {
    return (
      <div className="container mt-5">
        <div className="alert-modern danger">
          <i className="bi bi-exclamation-triangle-fill"></i>
          <span>Acesso negado. Apenas gestores podem acessar esta página.</span>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="container mt-5">
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
          <div className="loading-spinner"></div>
        </div>
      </div>
    );
  }

  const getProgressColor = (realizado, meta) => {
    const percentual = (realizado / meta) * 100;
    if (percentual >= 100) return 'success';
    if (percentual >= 70) return 'warning';
    return 'danger';
  };

  const getProgressWidth = (realizado, meta) => {
    return Math.min((realizado / meta) * 100, 100);
  };

  return (
    <div className="container-fluid mt-4">
      <div className="page-header">
        <h2>
          <i className="bi bi-speedometer2"></i>
          Dashboard do Gestor
        </h2>
        <button className="btn-modern primary" onClick={loadDashboard}>
          <i className="bi bi-arrow-clockwise"></i>
          Atualizar
        </button>
      </div>

      {error && (
        <div className="alert-modern danger">
          <i className="bi bi-exclamation-triangle-fill"></i>
          <span>{error}</span>
        </div>
      )}

      {dashboard && (
        <>
          {/* Estatísticas Gerais */}
          <div className="stats-grid">
            <div className="stat-card info">
              <div className="stat-card-header">
                <div className="stat-card-title">Total de Funcionários</div>
                <i className="bi bi-people-fill stat-card-icon"></i>
              </div>
              <div className="stat-card-value">{dashboard.estatisticas.total_funcionarios}</div>
              <div className="stat-card-subtitle">Funcionários ativos no sistema</div>
            </div>

            <div className="stat-card primary">
              <div className="stat-card-header">
                <div className="stat-card-title">KPOs Ativos</div>
                <i className="bi bi-award-fill stat-card-icon"></i>
              </div>
              <div className="stat-card-value">{dashboard.estatisticas.total_kpos}</div>
              <div className="stat-card-subtitle">Gerentes de performance</div>
            </div>

            <div className="stat-card success">
              <div className="stat-card-header">
                <div className="stat-card-title">Funcionários Regulares</div>
                <i className="bi bi-person-fill stat-card-icon"></i>
              </div>
              <div className="stat-card-value">{dashboard.estatisticas.total_regulares}</div>
              <div className="stat-card-subtitle">Colaboradores ativos</div>
            </div>
          </div>

          {/* Lista de KPOs com suas Metas */}
          <div className="performance-table-container">
            <div className="card-header">
              <h5>
                <i className="bi bi-graph-up-arrow"></i>
                Performance dos KPOs - {dashboard.mes_atual}/{dashboard.ano_atual}
              </h5>
            </div>
            <div className="card-body">
              {dashboard.kpos.length === 0 ? (
                <div className="empty-state">
                  <i className="bi bi-inbox"></i>
                  <h3>Nenhum KPO cadastrado</h3>
                  <p>Não há KPOs no sistema ainda. Promova funcionários para KPO na página de Gerenciar KPOs.</p>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table-modern">
                    <thead>
                      <tr>
                        <th><i className="bi bi-hash"></i> Matrícula</th>
                        <th><i className="bi bi-person"></i> Nome</th>
                        <th><i className="bi bi-briefcase"></i> Cargo</th>
                        <th><i className="bi bi-building"></i> Setor</th>
                        <th><i className="bi bi-geo-alt"></i> Filial</th>
                        <th><i className="bi bi-star"></i> Magaleans</th>
                        <th><i className="bi bi-patch-check"></i> Certificações</th>
                        <th><i className="bi bi-lightbulb"></i> Kaizens</th>
                        <th><i className="bi bi-tag"></i> Tipo Meta</th>
                      </tr>
                    </thead>
                    <tbody>
                      {dashboard.kpos.map((kpo) => (
                        <tr key={kpo.matricula}>
                          <td><strong>{kpo.matricula}</strong></td>
                          <td>{kpo.nome}</td>
                          <td>{kpo.cargo || <span style={{opacity: 0.5}}>-</span>}</td>
                          <td>{kpo.setor || <span style={{opacity: 0.5}}>-</span>}</td>
                          <td>{kpo.filial || <span style={{opacity: 0.5}}>-</span>}</td>
                          <td>
                            <div className="progress-modern">
                              <div 
                                className={`progress-bar-modern ${getProgressColor(kpo.meta.magaleans_realizados, kpo.meta.meta_magaleans)}`}
                                style={{width: `${getProgressWidth(kpo.meta.magaleans_realizados, kpo.meta.meta_magaleans)}%`}}
                              >
                                {kpo.meta.magaleans_realizados}/{kpo.meta.meta_magaleans}
                              </div>
                            </div>
                          </td>
                          <td>
                            <div className="progress-modern">
                              <div 
                                className={`progress-bar-modern ${getProgressColor(kpo.meta.certificacoes_realizadas, kpo.meta.meta_certificacoes)}`}
                                style={{width: `${getProgressWidth(kpo.meta.certificacoes_realizadas, kpo.meta.meta_certificacoes)}%`}}
                              >
                                {kpo.meta.certificacoes_realizadas}/{kpo.meta.meta_certificacoes}
                              </div>
                            </div>
                          </td>
                          <td>
                            <div className="progress-modern">
                              <div 
                                className={`progress-bar-modern ${getProgressColor(kpo.meta.kaizens_realizados, kpo.meta.meta_kaizens)}`}
                                style={{width: `${getProgressWidth(kpo.meta.kaizens_realizados, kpo.meta.meta_kaizens)}%`}}
                              >
                                {kpo.meta.kaizens_realizados}/{kpo.meta.meta_kaizens}
                              </div>
                            </div>
                          </td>
                          <td>
                            <span className={`badge-modern ${kpo.meta.tipo === 'individual' ? 'primary' : 'secondary'}`}>
                              <i className={`bi ${kpo.meta.tipo === 'individual' ? 'bi-person-fill' : 'bi-people-fill'}`}></i>
                              {kpo.meta.tipo}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

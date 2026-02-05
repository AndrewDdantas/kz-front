import { useState, useEffect } from 'react';
import { kpoAPI } from '../services/api.mock';

function Dashboard() {
  const [dashboard, setDashboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mes, setMes] = useState(new Date().getMonth() + 1);
  const [ano, setAno] = useState(new Date().getFullYear());

  useEffect(() => {
    carregarDashboard();
  }, [mes, ano]);

  const carregarDashboard = async () => {
    try {
      setLoading(true);
      const response = await kpoAPI.dashboard({ mes, ano });
      setDashboard(response.data);
    } catch (error) {
      console.error('Erro ao carregar dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const getProgressClass = (percentual) => {
    if (percentual >= 100) return '';
    if (percentual >= 50) return 'warning';
    return 'danger';
  };

  if (loading) {
    return <div className="loading">Carregando...</div>;
  }

  return (
    <div className="container">
      <div className="page-header">
        <h2>Dashboard KPOs - {mes}/{ano}</h2>
        <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
          <div className="form-group" style={{ marginBottom: 0, flexShrink: 0 }}>
            <label>Mês:</label>
            <select value={mes} onChange={(e) => setMes(Number(e.target.value))}>
              {[...Array(12)].map((_, i) => (
                <option key={i + 1} value={i + 1}>{i + 1}</option>
              ))}
            </select>
          </div>
          <div className="form-group" style={{ marginBottom: 0, flexShrink: 0 }}>
            <label>Ano:</label>
            <select value={ano} onChange={(e) => setAno(Number(e.target.value))}>
              {[2024, 2025, 2026].map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {dashboard.length === 0 ? (
        <div className="card">
          <p>Nenhum KPO cadastrado no sistema.</p>
        </div>
      ) : (
        <div className="grid">
          {dashboard.map((kpo) => (
            <div key={kpo.kpo.id} className="card">
              <h3>{kpo.kpo.nome}</h3>
              <p style={{ color: '#666', marginBottom: '1rem' }}>
                {kpo.kpo.cargo} - {kpo.kpo.setor}
              </p>

              <div style={{ marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span>Magaleans</span>
                  <span style={{ fontWeight: 'bold' }}>
                    {kpo.magaleans.realizado} / {kpo.magaleans.meta}
                  </span>
                </div>
                <div className="progress-bar">
                  <div
                    className={`progress-bar-fill ${getProgressClass(kpo.magaleans.percentual)}`}
                    style={{ width: `${Math.min(kpo.magaleans.percentual, 100)}%` }}
                  >
                    {kpo.magaleans.percentual.toFixed(0)}%
                  </div>
                </div>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span>Certificações</span>
                  <span style={{ fontWeight: 'bold' }}>
                    {kpo.certificacoes.realizado} / {kpo.certificacoes.meta}
                  </span>
                </div>
                <div className="progress-bar">
                  <div
                    className={`progress-bar-fill ${getProgressClass(kpo.certificacoes.percentual)}`}
                    style={{ width: `${Math.min(kpo.certificacoes.percentual, 100)}%` }}
                  >
                    {kpo.certificacoes.percentual.toFixed(0)}%
                  </div>
                </div>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span>Kaizens</span>
                  <span style={{ fontWeight: 'bold' }}>
                    {kpo.kaizens.realizado} / {kpo.kaizens.meta}
                  </span>
                </div>
                <div className="progress-bar">
                  <div
                    className={`progress-bar-fill ${getProgressClass(kpo.kaizens.percentual)}`}
                    style={{ width: `${Math.min(kpo.kaizens.percentual, 100)}%` }}
                  >
                    {kpo.kaizens.percentual.toFixed(0)}%
                  </div>
                </div>
              </div>

              <div style={{ marginTop: '1rem', textAlign: 'center' }}>
                {kpo.meta_geral_atingida ? (
                  <span className="badge badge-success">Meta Atingida ✓</span>
                ) : (
                  <span className="badge badge-warning">Em Progresso</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;

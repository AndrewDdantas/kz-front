import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext.local';
import gestorAPI from '../services/api.local';
import '../styles/gestor.css';

export default function GerenciarKPOs() {
  const { isGestor } = useAuth();
  const [kpos, setKpos] = useState([]);
  const [funcionarios, setFuncionarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [matriculaSelecionada, setMatriculaSelecionada] = useState('');
  const [acao, setAcao] = useState('');

  useEffect(() => {
    if (!isGestor()) {
      return;
    }
    
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [kposRes, funcsRes] = await Promise.all([
        gestorAPI.get('/gestor/kpos'),
        gestorAPI.get('/funcionarios')
      ]);
      
      setKpos(kposRes.data);
      // Filtrar apenas funcionários regulares para a listagem de promoção
      setFuncionarios(funcsRes.data.filter(f => f.tipo === 'REGULAR'));
      setError('');
    } catch (err) {
      setError(err.response?.data?.detail || 'Erro ao carregar dados');
      console.error('Erro ao carregar dados:', err);
    } finally {
      setLoading(false);
    }
  };

  const promoverAKPO = async () => {
    if (!matriculaSelecionada) {
      setError('Selecione um funcionário');
      return;
    }

    try {
      const response = await gestorAPI.post('/gestor/kpos/promover', {
        matricula: matriculaSelecionada
      });
      
      setSuccess(response.data.message);
      setError('');
      setMatriculaSelecionada('');
      await loadData();
    } catch (err) {
      setError(err.response?.data?.detail || 'Erro ao promover funcionário');
      console.error('Erro ao promover:', err);
    }
  };

  const rebaixarKPO = async (matricula) => {
    if (!confirm('Tem certeza que deseja rebaixar este KPO para funcionário regular?')) {
      return;
    }

    try {
      const response = await gestorAPI.post('/gestor/kpos/rebaixar', {
        matricula: matricula
      });
      
      setSuccess(response.data.message);
      setError('');
      await loadData();
    } catch (err) {
      setError(err.response?.data?.detail || 'Erro ao rebaixar KPO');
      console.error('Erro ao rebaixar:', err);
    }
  };

  if (!isGestor()) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger">
          Acesso negado. Apenas gestores podem acessar esta página.
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="container mt-5">
        <div className="text-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Carregando...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid mt-4">
      <h2 className="mb-4">Gerenciar KPOs</h2>

      {error && (
        <div className="alert alert-danger alert-dismissible fade show">
          {error}
          <button type="button" className="btn-close" onClick={() => setError('')}></button>
        </div>
      )}

      {success && (
        <div className="alert alert-success alert-dismissible fade show">
          {success}
          <button type="button" className="btn-close" onClick={() => setSuccess('')}></button>
        </div>
      )}

      {/* Promover Funcionário a KPO */}
      <div className="card mb-4">
        <div className="card-header">
          <h5 className="mb-0">Promover Funcionário a KPO</h5>
        </div>
        <div className="card-body">
          <div className="row">
            <div className="col-md-8">
              <select
                className="form-select"
                value={matriculaSelecionada}
                onChange={(e) => setMatriculaSelecionada(e.target.value)}
              >
                <option value="">Selecione um funcionário...</option>
                {funcionarios.map((func) => (
                  <option key={func.matricula} value={func.matricula}>
                    {func.matricula} - {func.nome} ({func.cargo || 'Sem cargo'})
                  </option>
                ))}
              </select>
            </div>
            <div className="col-md-4">
              <button
                className="btn btn-success w-100"
                onClick={promoverAKPO}
                disabled={!matriculaSelecionada}
              >
                <i className="bi bi-arrow-up-circle"></i> Promover a KPO
              </button>
            </div>
          </div>
          <div className="mt-2">
            <small className="text-muted">
              * KPOs podem gerenciar funcionários, treinamentos, kaizens e magaleans
            </small>
          </div>
        </div>
      </div>

      {/* Lista de KPOs Atuais */}
      <div className="card">
        <div className="card-header">
          <h5 className="mb-0">KPOs Ativos ({kpos.length})</h5>
        </div>
        <div className="card-body">
          {kpos.length === 0 ? (
            <div className="alert alert-info">
              Nenhum KPO cadastrado no sistema.
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Matrícula</th>
                    <th>Nome</th>
                    <th>Email</th>
                    <th>Cargo</th>
                    <th>Setor</th>
                    <th>Filial</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {kpos.map((kpo) => (
                    <tr key={kpo.matricula}>
                      <td><strong>{kpo.matricula}</strong></td>
                      <td>{kpo.nome}</td>
                      <td>{kpo.email || '-'}</td>
                      <td>{kpo.cargo || '-'}</td>
                      <td>{kpo.setor || '-'}</td>
                      <td>{kpo.filial || '-'}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-warning"
                          onClick={() => rebaixarKPO(kpo.matricula)}
                          title="Rebaixar para funcionário regular"
                        >
                          <i className="bi bi-arrow-down-circle"></i> Rebaixar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext.local';
import gestorAPI from '../services/api.local';
import '../styles/gestor.css';

export default function GerenciarMetas() {
  const { isGestor } = useAuth();
  const [kpos, setKpos] = useState([]);
  const [metasPadrao, setMetasPadrao] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  // Form states
  const [tipoMeta, setTipoMeta] = useState('padrao'); // 'padrao' ou 'individual'
  const [formPadrao, setFormPadrao] = useState({
    mes: 0, // 0 = geral
    ano: 0, // 0 = geral
    meta_magaleans: 4,
    meta_certificacoes: 10,
    meta_kaizens: 1
  });
  
  const [formIndividual, setFormIndividual] = useState({
    kpo_matricula: '',
    mes: new Date().getMonth() + 1,
    ano: new Date().getFullYear(),
    meta_magaleans: 4,
    meta_certificacoes: 10,
    meta_kaizens: 1
  });

  useEffect(() => {
    if (!isGestor()) {
      return;
    }
    
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [kposRes, metasRes] = await Promise.all([
        gestorAPI.get('/gestor/kpos'),
        gestorAPI.get('/gestor/metas-padrao')
      ]);
      
      setKpos(kposRes.data);
      setMetasPadrao(metasRes.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.detail || 'Erro ao carregar dados');
      console.error('Erro ao carregar dados:', err);
    } finally {
      setLoading(false);
    }
  };

  const criarMetaPadrao = async () => {
    try {
      const response = await gestorAPI.post('/gestor/metas-padrao', formPadrao);
      setSuccess('Meta padrão criada com sucesso!');
      setError('');
      await loadData();
      
      // Reset form
      setFormPadrao({
        mes: 0,
        ano: 0,
        meta_magaleans: 4,
        meta_certificacoes: 10,
        meta_kaizens: 1
      });
    } catch (err) {
      setError(err.response?.data?.detail || 'Erro ao criar meta padrão');
      console.error('Erro ao criar meta padrão:', err);
    }
  };

  const criarMetaIndividual = async () => {
    if (!formIndividual.kpo_matricula) {
      setError('Selecione um KPO');
      return;
    }

    try {
      const response = await gestorAPI.post('/gestor/kpos/metas', formIndividual);
      setSuccess(response.data.message);
      setError('');
      
      // Reset form
      setFormIndividual({
        kpo_matricula: '',
        mes: new Date().getMonth() + 1,
        ano: new Date().getFullYear(),
        meta_magaleans: 4,
        meta_certificacoes: 10,
        meta_kaizens: 1
      });
    } catch (err) {
      setError(err.response?.data?.detail || 'Erro ao criar meta individual');
      console.error('Erro ao criar meta individual:', err);
    }
  };

  const desativarMetaPadrao = async (metaId) => {
    if (!confirm('Deseja realmente desativar esta meta padrão?')) {
      return;
    }

    try {
      await gestorAPI.delete(`/gestor/metas-padrao/${metaId}`);
      setSuccess('Meta padrão desativada com sucesso!');
      setError('');
      await loadData();
    } catch (err) {
      setError(err.response?.data?.detail || 'Erro ao desativar meta padrão');
      console.error('Erro ao desativar meta padrão:', err);
    }
  };

  const getMesPorExtenso = (mes) => {
    const meses = ['Geral', 'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
                   'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
    return meses[mes] || mes;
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
      <h2 className="mb-4">Gerenciar Metas de KPOs</h2>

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

      {/* Escolher tipo de meta */}
      <div className="card mb-4">
        <div className="card-header">
          <div className="btn-group w-100" role="group">
            <button
              type="button"
              className={`btn ${tipoMeta === 'padrao' ? 'btn-primary' : 'btn-outline-primary'}`}
              onClick={() => setTipoMeta('padrao')}
            >
              Meta Padrão
            </button>
            <button
              type="button"
              className={`btn ${tipoMeta === 'individual' ? 'btn-primary' : 'btn-outline-primary'}`}
              onClick={() => setTipoMeta('individual')}
            >
              Meta Individual
            </button>
          </div>
        </div>
        <div className="card-body">
          {tipoMeta === 'padrao' ? (
            <div>
              <h5>Criar Meta Padrão</h5>
              <p className="text-muted">
                Meta padrão se aplica a todos os KPOs que não tiverem meta individual definida.
              </p>
              
              <div className="row g-3">
                <div className="col-md-3">
                  <label className="form-label">Mês (0 = Geral)</label>
                  <input
                    type="number"
                    className="form-control"
                    min="0"
                    max="12"
                    value={formPadrao.mes}
                    onChange={(e) => setFormPadrao({...formPadrao, mes: parseInt(e.target.value)})}
                  />
                  <small className="text-muted">0 = Todos os meses</small>
                </div>
                <div className="col-md-3">
                  <label className="form-label">Ano (0 = Geral)</label>
                  <input
                    type="number"
                    className="form-control"
                    min="0"
                    max="2100"
                    value={formPadrao.ano}
                    onChange={(e) => setFormPadrao({...formPadrao, ano: parseInt(e.target.value)})}
                  />
                  <small className="text-muted">0 = Todos os anos</small>
                </div>
                <div className="col-md-2">
                  <label className="form-label">Magaleans</label>
                  <input
                    type="number"
                    className="form-control"
                    min="0"
                    value={formPadrao.meta_magaleans}
                    onChange={(e) => setFormPadrao({...formPadrao, meta_magaleans: parseInt(e.target.value)})}
                  />
                </div>
                <div className="col-md-2">
                  <label className="form-label">Certificações</label>
                  <input
                    type="number"
                    className="form-control"
                    min="0"
                    value={formPadrao.meta_certificacoes}
                    onChange={(e) => setFormPadrao({...formPadrao, meta_certificacoes: parseInt(e.target.value)})}
                  />
                </div>
                <div className="col-md-2">
                  <label className="form-label">Kaizens</label>
                  <input
                    type="number"
                    className="form-control"
                    min="0"
                    value={formPadrao.meta_kaizens}
                    onChange={(e) => setFormPadrao({...formPadrao, meta_kaizens: parseInt(e.target.value)})}
                  />
                </div>
              </div>
              
              <button
                className="btn btn-success mt-3"
                onClick={criarMetaPadrao}
              >
                <i className="bi bi-plus-circle"></i> Criar Meta Padrão
              </button>
            </div>
          ) : (
            <div>
              <h5>Criar Meta Individual</h5>
              <p className="text-muted">
                Meta individual sobrescreve a meta padrão para um KPO específico em um mês/ano.
              </p>
              
              <div className="row g-3">
                <div className="col-md-4">
                  <label className="form-label">KPO</label>
                  <select
                    className="form-select"
                    value={formIndividual.kpo_matricula}
                    onChange={(e) => setFormIndividual({...formIndividual, kpo_matricula: e.target.value})}
                  >
                    <option value="">Selecione um KPO...</option>
                    {kpos.map((kpo) => (
                      <option key={kpo.matricula} value={kpo.matricula}>
                        {kpo.matricula} - {kpo.nome}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-md-2">
                  <label className="form-label">Mês</label>
                  <select
                    className="form-select"
                    value={formIndividual.mes}
                    onChange={(e) => setFormIndividual({...formIndividual, mes: parseInt(e.target.value)})}
                  >
                    {[...Array(12)].map((_, i) => (
                      <option key={i + 1} value={i + 1}>{getMesPorExtenso(i + 1)}</option>
                    ))}
                  </select>
                </div>
                <div className="col-md-2">
                  <label className="form-label">Ano</label>
                  <input
                    type="number"
                    className="form-control"
                    min="2020"
                    max="2100"
                    value={formIndividual.ano}
                    onChange={(e) => setFormIndividual({...formIndividual, ano: parseInt(e.target.value)})}
                  />
                </div>
                <div className="col-md-2">
                  <label className="form-label">Magaleans</label>
                  <input
                    type="number"
                    className="form-control"
                    min="0"
                    value={formIndividual.meta_magaleans}
                    onChange={(e) => setFormIndividual({...formIndividual, meta_magaleans: parseInt(e.target.value)})}
                  />
                </div>
                <div className="col-md-2">
                  <label className="form-label">Certificações</label>
                  <input
                    type="number"
                    className="form-control"
                    min="0"
                    value={formIndividual.meta_certificacoes}
                    onChange={(e) => setFormIndividual({...formIndividual, meta_certificacoes: parseInt(e.target.value)})}
                  />
                </div>
                <div className="col-md-2">
                  <label className="form-label">Kaizens</label>
                  <input
                    type="number"
                    className="form-control"
                    min="0"
                    value={formIndividual.meta_kaizens}
                    onChange={(e) => setFormIndividual({...formIndividual, meta_kaizens: parseInt(e.target.value)})}
                  />
                </div>
              </div>
              
              <button
                className="btn btn-success mt-3"
                onClick={criarMetaIndividual}
                disabled={!formIndividual.kpo_matricula}
              >
                <i className="bi bi-plus-circle"></i> Criar Meta Individual
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Lista de Metas Padrão */}
      <div className="card">
        <div className="card-header">
          <h5 className="mb-0">Metas Padrão Ativas</h5>
        </div>
        <div className="card-body">
          {metasPadrao.length === 0 ? (
            <div className="alert alert-info">
              Nenhuma meta padrão cadastrada.
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Período</th>
                    <th>Magaleans</th>
                    <th>Certificações</th>
                    <th>Kaizens</th>
                    <th>Criada em</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {metasPadrao.map((meta) => (
                    <tr key={meta.id}>
                      <td>
                        <strong>
                          {meta.mes === 0 && meta.ano === 0 ? 'Geral (Todos)' : ''}
                          {meta.mes === 0 && meta.ano !== 0 ? `Ano ${meta.ano} (Todos os meses)` : ''}
                          {meta.mes !== 0 && meta.ano === 0 ? `${getMesPorExtenso(meta.mes)} (Todos os anos)` : ''}
                          {meta.mes !== 0 && meta.ano !== 0 ? `${getMesPorExtenso(meta.mes)}/${meta.ano}` : ''}
                        </strong>
                      </td>
                      <td><span className="badge bg-info">{meta.meta_magaleans}</span></td>
                      <td><span className="badge bg-info">{meta.meta_certificacoes}</span></td>
                      <td><span className="badge bg-info">{meta.meta_kaizens}</span></td>
                      <td>{new Date(meta.created_at).toLocaleDateString()}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => desativarMetaPadrao(meta.id)}
                        >
                          <i className="bi bi-trash"></i> Desativar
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

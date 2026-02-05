import { useState, useEffect } from 'react';
import { treinamentosAPI } from '../services/api.mock';

function Treinamentos() {
  const [treinamentos, setTreinamentos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [modoLote, setModoLote] = useState(false);
  const [formData, setFormData] = useState({
    matricula_funcionario: '',
    data_inicio: '',
    observacoes: ''
  });
  const [formDataLote, setFormDataLote] = useState({
    matriculas_texto: '',
    data_inicio: '',
    observacoes: ''
  });

  useEffect(() => {
    carregarDados();
  }, []);

  const carregarDados = async () => {
    try {
      setLoading(true);
      const response = await treinamentosAPI.listar();
      setTreinamentos(response.data);
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (modoLote) {
        // Processar lista de matrículas
        const matriculas = formDataLote.matriculas_texto
          .split(/[\n,;]+/)  // Separa por quebra de linha, vírgula ou ponto e vírgula
          .map(m => m.trim())
          .filter(m => m.length > 0);

        if (matriculas.length === 0) {
          alert('Por favor, insira pelo menos uma matrícula');
          return;
        }

        await treinamentosAPI.criarLote({
          matriculas_funcionarios: matriculas,
          data_inicio: formDataLote.data_inicio,
          observacoes: formDataLote.observacoes
        });
        alert(`${matriculas.length} treinamento(s) criado(s) com sucesso!`);
      } else {
        await treinamentosAPI.criar(formData);
      }
      setShowModal(false);
      resetForm();
      carregarDados();
    } catch (error) {
      console.error('Erro ao criar treinamento:', error);
      alert('Erro ao criar treinamento');
    }
  };

  const resetForm = () => {
    setFormData({
      matricula_funcionario: '',
      data_inicio: '',
      observacoes: ''
    });
    setFormDataLote({
      matriculas_texto: '',
      data_inicio: '',
      observacoes: ''
    });
    setModoLote(false);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    resetForm();
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      'em_andamento': { class: 'badge-info', text: 'Em Andamento' },
      'concluido': { class: 'badge-success', text: 'Concluído' },
      'cancelado': { class: 'badge-danger', text: 'Cancelado' }
    };
    const info = statusMap[status] || { class: 'badge-secondary', text: status };
    return <span className={`badge ${info.class}`}>{info.text}</span>;
  };

  const formatarData = (data) => {
    if (!data) return 'N/A';
    return new Date(data).toLocaleDateString('pt-BR');
  };

  const calcularPrazoEntrega = () => {
    if (!formData.data_inicio) return '';
    const data = new Date(formData.data_inicio);
    data.setMonth(data.getMonth() + 6);
    return formatarData(data.toISOString().split('T')[0]);
  };

  if (loading) {
    return <div className="loading">Carregando...</div>;
  }

  return (
    <div className="container">
      <div className="page-header">
        <h2>Treinamentos Yellow Belt</h2>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          Novo Treinamento
        </button>
      </div>

      <div className="card">
        <table>
          <thead>
            <tr>
              <th>Matrícula</th>
              <th>Funcionário</th>
              <th>Data Início</th>
              <th>Prazo Entrega</th>
              <th>Status</th>
              <th>Observações</th>
            </tr>
          </thead>
          <tbody>
            {treinamentos.map((treinamento) => (
              <tr key={treinamento.id}>
                <td>{treinamento.funcionario?.matricula || 'N/A'}</td>
                <td>
                  {treinamento.funcionario?.nome || (
                    <span className="badge badge-warning">Aguardando cadastro</span>
                  )}
                </td>
                <td>{formatarData(treinamento.data_inicio)}</td>
                <td>{formatarData(treinamento.prazo_entrega)}</td>
                <td>{getStatusBadge(treinamento.status)}</td>
                <td>{treinamento.observacoes || '-'}</td>
              </tr>
            ))}
            {treinamentos.length === 0 && (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                  Nenhum treinamento cadastrado
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Novo Treinamento Yellow Belt</h2>
              <button className="modal-close" onClick={handleCloseModal}>&times;</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Matrícula do Funcionário:</label>
                <input
                  type="text"
                  value={formData.matricula_funcionario}
                  onChange={(e) => setFormData({ ...formData, matricula_funcionario: e.target.value })}
                  placeholder="Ex: 12345"
                  required
                />
                <small style={{ color: 'var(--text-muted)', display: 'block', marginTop: '0.5rem' }}>
                  Se o funcionário não estiver cadastrado, um registro será criado automaticamente
                </small>
              </div>
              <div className="form-group">
                <label>Data de Início:</label>
                <input
                  type="date"
                  value={formData.data_inicio}
                  onChange={(e) => setFormData({ ...formData, data_inicio: e.target.value })}
                  required
                />
              </div>
              {formData.data_inicio && (
                <div className="form-group">
                  <label>Prazo de Entrega (6 meses):</label>
                  <input
                    type="text"
                    value={calcularPrazoEntrega()}
                    readOnly
                    disabled
                    style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}
                  />
                  <small style={{ color: 'var(--text-muted)', display: 'block', marginTop: '0.5rem' }}>
                    Prazo calculado automaticamente (6 meses após a data de início)
                  </small>
                </div>
              )}
              <div className="form-group">
                <label>Observações:</label>
                <textarea
                  value={formData.observacoes}
                  onChange={(e) => setFormData({ ...formData, observacoes: e.target.value })}
                  rows="3"
                  placeholder="Observações opcionais sobre o treinamento..."
                />
              </div>
              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>
                  Cancelar
                </button>
                <button type="submit" className="btn btn-primary">
                  Criar Treinamento
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Treinamentos;

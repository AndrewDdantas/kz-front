import { useState, useEffect } from 'react';
import { magaleansAPI, funcionariosAPI } from '../services/api.mock';

function Magaleans() {
  const [magaleans, setMagaleans] = useState([]);
  const [funcionarios, setFuncionarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    titulo: '',
    descricao: '',
    responsavel_id: '',
    data_inicio: ''
  });

  useEffect(() => {
    carregarDados();
  }, []);

  const carregarDados = async () => {
    try {
      setLoading(true);
      const [magaleansResponse, funcsResponse] = await Promise.all([
        magaleansAPI.listar(),
        funcionariosAPI.listar({ ativo: true })
      ]);
      setMagaleans(magaleansResponse.data);
      setFuncionarios(funcsResponse.data);
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await magaleansAPI.criar(formData);
      setShowModal(false);
      resetForm();
      carregarDados();
    } catch (error) {
      console.error('Erro ao criar magalean:', error);
      alert('Erro ao criar magalean');
    }
  };

  const resetForm = () => {
    setFormData({
      titulo: '',
      descricao: '',
      responsavel_id: '',
      data_inicio: ''
    });
  };

  const handleCloseModal = () => {
    setShowModal(false);
    resetForm();
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      'pendente': { class: 'badge-warning', text: 'Pendente' },
      'em_andamento': { class: 'badge-info', text: 'Em Andamento' },
      'concluida': { class: 'badge-success', text: 'Concluída' },
      'aprovada': { class: 'badge-success', text: 'Aprovada' },
      'rejeitada': { class: 'badge-danger', text: 'Rejeitada' }
    };
    const info = statusMap[status] || { class: 'badge-secondary', text: status };
    return <span className={`badge ${info.class}`}>{info.text}</span>;
  };

  if (loading) {
    return <div className="loading">Carregando...</div>;
  }

  return (
    <div className="container">
      <div className="page-header">
        <h2>Magaleans</h2>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          Novo Magalean
        </button>
      </div>

      <div className="card">
        <table>
          <thead>
            <tr>
              <th>Título</th>
              <th>Responsável</th>
              <th>Data Início</th>
              <th>Status</th>
              <th>Descrição</th>
            </tr>
          </thead>
          <tbody>
            {magaleans.map((magalean) => (
              <tr key={magalean.id}>
                <td>{magalean.titulo}</td>
                <td>{magalean.responsavel?.nome || 'N/A'}</td>
                <td>{new Date(magalean.data_inicio).toLocaleDateString('pt-BR')}</td>
                <td>{getStatusBadge(magalean.status)}</td>
                <td>{magalean.descricao || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Novo Magalean</h2>
              <button className="modal-close" onClick={handleCloseModal}>&times;</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Título:</label>
                <input
                  type="text"
                  value={formData.titulo}
                  onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Responsável:</label>
                <select
                  value={formData.responsavel_id}
                  onChange={(e) => setFormData({ ...formData, responsavel_id: Number(e.target.value) })}
                  required
                >
                  <option value="">Selecione...</option>
                  {funcionarios.map((func) => (
                    <option key={func.id} value={func.id}>
                      {func.nome} - {func.cargo}
                    </option>
                  ))}
                </select>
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
              <div className="form-group">
                <label>Descrição:</label>
                <textarea
                  value={formData.descricao}
                  onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
                  rows="3"
                />
              </div>
              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>
                  Cancelar
                </button>
                <button type="submit" className="btn btn-primary">
                  Criar Magalean
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Magaleans;

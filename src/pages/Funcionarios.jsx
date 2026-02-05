import { useState, useEffect } from 'react';
import { funcionariosAPI } from '../services/api.mock';

function Funcionarios() {
  const [funcionarios, setFuncionarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editando, setEditando] = useState(null);
  const [formData, setFormData] = useState({
    nome: '',
    cargo: '',
    setor: '',
    filial: '',
    tipo: 'regular',
    ativo: true
  });

  useEffect(() => {
    carregarFuncionarios();
  }, []);

  const carregarFuncionarios = async () => {
    try {
      setLoading(true);
      const response = await funcionariosAPI.listar();
      setFuncionarios(response.data);
    } catch (error) {
      console.error('Erro ao carregar funcionários:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editando) {
        await funcionariosAPI.atualizar(editando, formData);
      } else {
        await funcionariosAPI.criar(formData);
      }
      setShowModal(false);
      resetForm();
      carregarFuncionarios();
    } catch (error) {
      console.error('Erro ao salvar funcionário:', error);
      alert('Erro ao salvar funcionário');
    }
  };

  const handleEdit = (funcionario) => {
    setEditando(funcionario.id);
    setFormData({
      nome: funcionario.nome,
      cargo: funcionario.cargo,
      setor: funcionario.setor,
      filial: funcionario.filial,
      tipo: funcionario.tipo,
      ativo: funcionario.ativo
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Deseja realmente desativar este funcionário?')) {
      try {
        await funcionariosAPI.deletar(id);
        carregarFuncionarios();
      } catch (error) {
        console.error('Erro ao deletar funcionário:', error);
        alert('Erro ao deletar funcionário');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      nome: '',
      cargo: '',
      setor: '',
      filial: '',
      tipo: 'regular',
      ativo: true
    });
    setEditando(null);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    resetForm();
  };

  if (loading) {
    return <div className="loading">Carregando...</div>;
  }

  return (
    <div className="container">
      <div className="page-header">
        <h2>Funcionários</h2>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          Novo Funcionário
        </button>
      </div>

      <div className="card">
        <table>
          <thead>
            <tr>
              <th>Nome</th>
              <th>Cargo</th>
              <th>Setor</th>
              <th>Filial</th>
              <th>Tipo</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {funcionarios.map((func) => (
              <tr key={func.id}>
                <td>{func.nome}</td>
                <td>{func.cargo}</td>
                <td>{func.setor}</td>
                <td>{func.filial}</td>
                <td>
                  <span className={`badge ${func.tipo === 'kpo' ? 'badge-info' : 'badge-secondary'}`}>
                    {func.tipo.toUpperCase()}
                  </span>
                </td>
                <td>
                  <span className={`badge ${func.ativo ? 'badge-success' : 'badge-danger'}`}>
                    {func.ativo ? 'Ativo' : 'Inativo'}
                  </span>
                </td>
                <td>
                  <div className="actions">
                    <button className="btn btn-secondary" onClick={() => handleEdit(func)}>
                      Editar
                    </button>
                    <button className="btn btn-danger" onClick={() => handleDelete(func.id)}>
                      Desativar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editando ? 'Editar Funcionário' : 'Novo Funcionário'}</h2>
              <button className="modal-close" onClick={handleCloseModal}>&times;</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Nome:</label>
                <input
                  type="text"
                  value={formData.nome}
                  onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Cargo:</label>
                <input
                  type="text"
                  value={formData.cargo}
                  onChange={(e) => setFormData({ ...formData, cargo: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Setor:</label>
                <input
                  type="text"
                  value={formData.setor}
                  onChange={(e) => setFormData({ ...formData, setor: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Filial:</label>
                <input
                  type="text"
                  value={formData.filial}
                  onChange={(e) => setFormData({ ...formData, filial: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Tipo:</label>
                <select
                  value={formData.tipo}
                  onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}
                >
                  <option value="regular">Regular</option>
                  <option value="kpo">KPO</option>
                </select>
              </div>
              <div className="form-group">
                <label>
                  <input
                    type="checkbox"
                    checked={formData.ativo}
                    onChange={(e) => setFormData({ ...formData, ativo: e.target.checked })}
                  />
                  {' '}Ativo
                </label>
              </div>
              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>
                  Cancelar
                </button>
                <button type="submit" className="btn btn-primary">
                  Salvar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Funcionarios;

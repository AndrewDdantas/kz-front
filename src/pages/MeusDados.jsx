import { useState, useEffect } from 'react';
import { meuAPI } from '../services/api.mock';
import { useAuth } from '../contexts/AuthContext.mock';

function MeusDados() {
  const { user, isRegularEmployee } = useAuth();
  const [kaizens, setKaizens] = useState([]);
  const [magaleans, setMagaleans] = useState([]);
  const [certificacoes, setCertificacoes] = useState([]);
  const [estatisticas, setEstatisticas] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    carregarDados();
  }, []);

  const carregarDados = async () => {
    try {
      setLoading(true);
      const [kaizensRes, magaleansRes, certificacoesRes, statsRes] = await Promise.all([
        meuAPI.kaizens(),
        meuAPI.magaleans(),
        meuAPI.certificacoes(),
        meuAPI.estatisticas(),
      ]);

      setKaizens(kaizensRes.data);
      setMagaleans(magaleansRes.data);
      setCertificacoes(certificacoesRes.data);
      setEstatisticas(statsRes.data);
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
      alert('Erro ao carregar seus dados');
    } finally {
      setLoading(false);
    }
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
        <h2>Meus Dados</h2>
        <p>Bem-vindo(a), {user?.name || user?.preferred_username}!</p>
      </div>

      {estatisticas && (
        <div className="grid">
          <div className="stats-card">
            <h3>Kaizens</h3>
            <div className="value">{estatisticas.totais.kaizens}</div>
            <p>{estatisticas.totais.kaizens_concluidos} concluídos</p>
          </div>
          <div className="stats-card">
            <h3>Magaleans</h3>
            <div className="value">{estatisticas.totais.magaleans}</div>
            <p>{estatisticas.totais.magaleans_concluidos} concluídos</p>
          </div>
          <div className="stats-card">
            <h3>Certificações</h3>
            <div className="value">{estatisticas.totais.certificacoes}</div>
            <p>Yellow Belt</p>
          </div>
        </div>
      )}

      <div className="card">
        <h3>Meus Kaizens</h3>
        {kaizens.length === 0 ? (
          <p>Você ainda não possui Kaizens registrados.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Título</th>
                <th>Data Início</th>
                <th>Status</th>
                <th>Descrição</th>
              </tr>
            </thead>
            <tbody>
              {kaizens.map((kaizen) => (
                <tr key={kaizen.id}>
                  <td>{kaizen.titulo}</td>
                  <td>{new Date(kaizen.data_inicio).toLocaleDateString('pt-BR')}</td>
                  <td>{getStatusBadge(kaizen.status)}</td>
                  <td>{kaizen.descricao || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="card">
        <h3>Meus Magaleans</h3>
        {magaleans.length === 0 ? (
          <p>Você ainda não possui Magaleans registrados.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Título</th>
                <th>Data Início</th>
                <th>Status</th>
                <th>Descrição</th>
              </tr>
            </thead>
            <tbody>
              {magaleans.map((magalean) => (
                <tr key={magalean.id}>
                  <td>{magalean.titulo}</td>
                  <td>{new Date(magalean.data_inicio).toLocaleDateString('pt-BR')}</td>
                  <td>{getStatusBadge(magalean.status)}</td>
                  <td>{magalean.descricao || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="card">
        <h3>Minhas Certificações</h3>
        {certificacoes.length === 0 ? (
          <p>Você ainda não possui certificações Yellow Belt.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Data Certificação</th>
                <th>Status</th>
                <th>Observações</th>
              </tr>
            </thead>
            <tbody>
              {certificacoes.map((cert) => (
                <tr key={cert.id}>
                  <td>{new Date(cert.data_certificacao).toLocaleDateString('pt-BR')}</td>
                  <td>
                    <span className={`badge ${cert.valida ? 'badge-success' : 'badge-danger'}`}>
                      {cert.valida ? 'Válida' : 'Inválida'}
                    </span>
                  </td>
                  <td>{cert.observacoes || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default MeusDados;

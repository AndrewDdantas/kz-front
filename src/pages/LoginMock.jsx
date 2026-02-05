import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext.mock';
import { useNavigate } from 'react-router-dom';

function LoginMock() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState('coordenador_lean');

  const userTypes = [
    {
      value: 'funcionario',
      label: 'Funcionário Regular',
      description: 'Acesso apenas aos próprios dados',
      roles: ['funcionario'],
      name: 'João Silva',
      email: 'joao@empresa.com'
    },
    {
      value: 'kpo',
      label: 'KPO',
      description: 'Acesso a dashboards e gestão de atividades',
      roles: ['kpo'],
      name: 'Maria Santos',
      email: 'maria@empresa.com'
    },
    {
      value: 'coordenador_lean',
      label: 'Coordenador Lean',
      description: 'Acesso total ao sistema',
      roles: ['coordenador_lean'],
      name: 'Admin Coordenador',
      email: 'admin@empresa.com'
    },
    {
      value: 'gerente_lean',
      label: 'Gerente Lean',
      description: 'Acesso total ao sistema',
      roles: ['gerente_lean'],
      name: 'Admin Gerente',
      email: 'gerente@empresa.com'
    },
  ];

  const handleLogin = () => {
    const selectedUser = userTypes.find(type => type.value === selectedType);

    const userData = {
      name: selectedUser.name,
      email: selectedUser.email,
      preferred_username: selectedUser.email,
      roles: selectedUser.roles
    };

    login(userData);
    navigate('/');
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h2>Sistema de Melhoria Contínua</h2>
          <p>Escolha o tipo de usuário para testar o sistema</p>
        </div>

        <div>
          {userTypes.map((type) => (
            <div
              key={type.value}
              onClick={() => setSelectedType(type.value)}
              className={`user-type-option ${selectedType === type.value ? 'selected' : ''}`}
            >
              <div className="user-type-header">
                <input
                  type="radio"
                  checked={selectedType === type.value}
                  onChange={() => setSelectedType(type.value)}
                />
                <strong>{type.label}</strong>
              </div>
              <div className="user-type-details">
                <div>{type.description}</div>
                <div style={{ marginTop: '0.25rem', fontSize: '0.85rem' }}>
                  {type.name} ({type.email})
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={handleLogin}
          className="btn btn-primary"
          style={{ width: '100%' }}
        >
          Entrar como {userTypes.find(t => t.value === selectedType)?.label}
        </button>

        <div className="dev-notice">
          <strong>Modo de Desenvolvimento</strong>
          <p>
            Esta é uma autenticação simulada apenas para desenvolvimento.
            Em produção, use Keycloak para autenticação real.
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginMock;

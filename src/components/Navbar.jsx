import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function Navbar() {
  const location = useLocation();
  const { authenticated, user, isAdmin, isKPO, isRegularEmployee, logout, login } = useAuth();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <div className="navbar">
      <h1>Sistema de Melhoria Contínua</h1>
      {authenticated ? (
        <>
          <nav>
            {/* Links para todos os usuários autenticados */}
            {isRegularEmployee() && (
              <Link to="/meus-dados" className={isActive('/meus-dados')}>Meus Dados</Link>
            )}

            {/* Links para KPOs, Coordenadores e Gerentes */}
            {(isKPO() || isAdmin()) && (
              <>
                <Link to="/dashboard" className={isActive('/dashboard')}>Dashboard</Link>
                <Link to="/treinamentos" className={isActive('/treinamentos')}>Treinamentos</Link>
                <Link to="/kaizens" className={isActive('/kaizens')}>Kaizens</Link>
                <Link to="/magaleans" className={isActive('/magaleans')}>Magaleans</Link>
              </>
            )}

            {/* Links apenas para Coordenadores e Gerentes */}
            {isAdmin() && (
              <Link to="/funcionarios" className={isActive('/funcionarios')}>Funcionários</Link>
            )}
          </nav>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '1rem' }}>
            <span style={{ fontSize: '0.9rem' }}>
              Olá, {user?.name || user?.preferred_username}
            </span>
            <button
              onClick={logout}
              style={{
                padding: '0.25rem 0.75rem',
                background: 'rgba(255,255,255,0.2)',
                border: '1px solid white',
                borderRadius: '4px',
                color: 'white',
                cursor: 'pointer'
              }}
            >
              Sair
            </button>
          </div>
        </>
      ) : (
        <div style={{ marginTop: '1rem' }}>
          <button
            onClick={login}
            style={{
              padding: '0.5rem 1rem',
              background: 'white',
              border: 'none',
              borderRadius: '4px',
              color: '#1976d2',
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            Entrar
          </button>
        </div>
      )}
    </div>
  );
}

export default Navbar;

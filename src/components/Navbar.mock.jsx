import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.mock';

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { authenticated, user, isAdmin, isKPO, isRegularEmployee, logout } = useAuth();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!authenticated) {
    return null;
  }

  const getUserInitials = () => {
    const name = user?.name || user?.preferred_username || 'U';
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  const getUserRole = () => {
    const roles = user?.roles || [];
    if (roles.includes('gerente_lean')) return 'Gerente Lean';
    if (roles.includes('coordenador_lean')) return 'Coordenador Lean';
    if (roles.includes('kpo')) return 'KPO';
    return 'Funcionário';
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1>SMC</h1>
        <div className="subtitle">Sistema de Melhoria Contínua</div>
      </div>

      <nav className="sidebar-nav">
        {/* Links para funcionários regulares */}
        {isRegularEmployee() && (
          <div className="nav-section">
            <div className="nav-section-title">Meu Acesso</div>
            <Link to="/meus-dados" className={`nav-link ${isActive('/meus-dados')}`}>
              Meus Dados
            </Link>
          </div>
        )}

        {/* Links para KPOs, Coordenadores e Gerentes */}
        {(isKPO() || isAdmin()) && (
          <div className="nav-section">
            <div className="nav-section-title">Gestão</div>
            <Link to="/dashboard" className={`nav-link ${isActive('/dashboard')}`}>
              Dashboard
            </Link>
            <Link to="/treinamentos" className={`nav-link ${isActive('/treinamentos')}`}>
              Treinamentos
            </Link>
            <Link to="/kaizens" className={`nav-link ${isActive('/kaizens')}`}>
              Kaizens
            </Link>
            <Link to="/magaleans" className={`nav-link ${isActive('/magaleans')}`}>
              Magaleans
            </Link>
          </div>
        )}

        {/* Links apenas para Coordenadores e Gerentes */}
        {isAdmin() && (
          <div className="nav-section">
            <div className="nav-section-title">Administração</div>
            <Link to="/funcionarios" className={`nav-link ${isActive('/funcionarios')}`}>
              Funcionários
            </Link>
          </div>
        )}
      </nav>

      <div className="sidebar-footer">
        <div className="user-info">
          <div className="user-avatar">{getUserInitials()}</div>
          <div className="user-details">
            <div className="user-name">{user?.name || user?.preferred_username}</div>
            <div className="user-role">{getUserRole()}</div>
          </div>
        </div>
        <button onClick={handleLogout} className="btn btn-logout">
          Sair
        </button>
      </div>
    </aside>
  );
}

export default Navbar;

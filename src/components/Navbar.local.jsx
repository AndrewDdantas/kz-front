import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.local';

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, authenticated, logout, isKPO, isGestor } = useAuth();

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
    const name = user?.nome || 'U';
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  const getUserRole = () => {
    if (isGestor()) return 'Gestor';
    if (isKPO()) return 'KPO';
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
        {!isKPO() && !isGestor() && (
          <div className="nav-section">
            <div className="nav-section-title">Meu Acesso</div>
            <Link to="/meus-dados" className={`nav-link ${isActive('/meus-dados')}`}>
              Meus Dados
            </Link>
          </div>
        )}

        {/* Links para Gestores */}
        {isGestor() && (
          <>
            <div className="nav-section">
              <div className="nav-section-title">Administração</div>
              <Link to="/" className={`nav-link ${isActive('/')}`}>
                Dashboard Gestor
              </Link>
              <Link to="/gerenciar-kpos" className={`nav-link ${isActive('/gerenciar-kpos')}`}>
                Gerenciar KPOs
              </Link>
              <Link to="/gerenciar-metas" className={`nav-link ${isActive('/gerenciar-metas')}`}>
                Gerenciar Metas
              </Link>
            </div>
            <div className="nav-section">
              <div className="nav-section-title">Gestão Operacional</div>
              <Link to="/funcionarios" className={`nav-link ${isActive('/funcionarios')}`}>
                Funcionários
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
            <div className="nav-section">
              <div className="nav-section-title">Pessoal</div>
              <Link to="/meus-dados" className={`nav-link ${isActive('/meus-dados')}`}>
                Meus Dados
              </Link>
            </div>
          </>
        )}

        {/* Links para KPOs (não gestores) */}
        {isKPO() && !isGestor() && (
          <>
            <div className="nav-section">
              <div className="nav-section-title">Gestão</div>
              <Link to="/" className={`nav-link ${isActive('/')}`}>
                Dashboard
              </Link>
              <Link to="/funcionarios" className={`nav-link ${isActive('/funcionarios')}`}>
                Funcionários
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
            <div className="nav-section">
              <div className="nav-section-title">Pessoal</div>
              <Link to="/meus-dados" className={`nav-link ${isActive('/meus-dados')}`}>
                Meus Dados
              </Link>
            </div>
          </>
        )}
      </nav>

      <div className="sidebar-footer">
        <div className="user-info">
          <div className="user-avatar">{getUserInitials()}</div>
          <div className="user-details">
            <div className="user-name">{user?.nome}</div>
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

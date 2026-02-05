import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.mock';

function ProtectedRoute({ children, requiredRoles = [] }) {
  const { authenticated, loading, hasAnyRole, isAdmin } = useAuth();

  if (loading) {
    return <div className="loading">Carregando...</div>;
  }

  if (!authenticated) {
    return <Navigate to="/login" replace />;
  }

  // Se requer roles específicas
  if (requiredRoles.length > 0 && !hasAnyRole(requiredRoles) && !isAdmin()) {
    return (
      <div className="container">
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <h2>Acesso Negado</h2>
          <p>Você não possui permissão para acessar esta página.</p>
          <p style={{ marginTop: '1rem', color: '#666' }}>
            Roles necessárias: {requiredRoles.join(', ')}
          </p>
        </div>
      </div>
    );
  }

  return children;
}

export default ProtectedRoute;

import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.local';

export default function ProtectedRoute({ children, requireKPO = false, requireGestor = false }) {
  const { authenticated, loading, isKPO, isGestor } = useAuth();

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh' 
      }}>
        <div>Carregando...</div>
      </div>
    );
  }

  if (!authenticated) {
    return <Navigate to="/login" replace />;
  }

  // Se requer Gestor especificamente
  if (requireGestor && !isGestor()) {
    return <Navigate to="/meus-dados" replace />;
  }

  // Se requer KPO, Gestor também pode acessar (Gestor tem todas as permissões de KPO)
  if (requireKPO && !isKPO() && !isGestor()) {
    return <Navigate to="/meus-dados" replace />;
  }

  return children;
}

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Dashboard from './pages/Dashboard';
import Funcionarios from './pages/Funcionarios';
import Treinamentos from './pages/Treinamentos';
import Kaizens from './pages/Kaizens';
import Magaleans from './pages/Magaleans';
import MeusDados from './pages/MeusDados';
import LoginMock from './pages/LoginMock';
import './App.css';

function App() {
  const { authenticated, loading, isAdmin, isKPO, isRegularEmployee } = useAuth();

  if (loading) {
    return <div className="loading">Carregando...</div>;
  }

  // Redirecionar funcionários regulares para "Meus Dados"
  const HomePage = () => {
    if (!authenticated) {
      return <Navigate to="/login" replace />;
    }

    if (isRegularEmployee()) {
      return <Navigate to="/meus-dados" replace />;
    }

    return <Dashboard />;
  };

  return (
    <Router>
      {authenticated && <Navbar />}
      <Routes>
        {/* Rota de Login Mock */}
        <Route path="/login" element={<LoginMock />} />

        <Route path="/" element={<HomePage />} />

        {/* Rota para funcionários regulares - todos podem acessar */}
        <Route
          path="/meus-dados"
          element={
            <ProtectedRoute>
              <MeusDados />
            </ProtectedRoute>
          }
        />

        {/* Rotas administrativas - apenas KPOs, Coordenadores e Gerentes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute requiredRoles={['kpo', 'coordenador_lean', 'gerente_lean']}>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/funcionarios"
          element={
            <ProtectedRoute requiredRoles={['coordenador_lean', 'gerente_lean']}>
              <Funcionarios />
            </ProtectedRoute>
          }
        />

        <Route
          path="/treinamentos"
          element={
            <ProtectedRoute requiredRoles={['kpo', 'coordenador_lean', 'gerente_lean']}>
              <Treinamentos />
            </ProtectedRoute>
          }
        />

        <Route
          path="/kaizens"
          element={
            <ProtectedRoute requiredRoles={['kpo', 'coordenador_lean', 'gerente_lean']}>
              <Kaizens />
            </ProtectedRoute>
          }
        />

        <Route
          path="/magaleans"
          element={
            <ProtectedRoute requiredRoles={['kpo', 'coordenador_lean', 'gerente_lean']}>
              <Magaleans />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;

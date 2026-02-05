import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext.local';
import ProtectedRoute from './components/ProtectedRoute.local';
import Navbar from './components/Navbar.local';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import DashboardGestor from './pages/DashboardGestor';
import GerenciarKPOs from './pages/GerenciarKPOs';
import GerenciarMetas from './pages/GerenciarMetas';
import Funcionarios from './pages/Funcionarios';
import Treinamentos from './pages/Treinamentos';
import Kaizens from './pages/Kaizens';
import Magaleans from './pages/Magaleans';
import MeusDados from './pages/MeusDados.local';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="app-layout">
          <Navbar />
          <main className="main-content">
            <div className="container">
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                
                {/* Rotas do Gestor */}
                <Route
                  path="/"
                  element={
                    <ProtectedRoute requireGestor>
                      <DashboardGestor />
                    </ProtectedRoute>
                  }
                />
                
                <Route
                  path="/gerenciar-kpos"
                  element={
                    <ProtectedRoute requireGestor>
                      <GerenciarKPOs />
                    </ProtectedRoute>
                  }
                />
                
                <Route
                  path="/gerenciar-metas"
                  element={
                    <ProtectedRoute requireGestor>
                      <GerenciarMetas />
                    </ProtectedRoute>
                  }
                />
                
                {/* Rotas compartilhadas KPO/Gestor */}
                <Route
                  path="/funcionarios"
                  element={
                    <ProtectedRoute requireKPO>
                      <Funcionarios />
                    </ProtectedRoute>
                  }
                />
                
                <Route
                  path="/treinamentos"
                  element={
                    <ProtectedRoute requireKPO>
                      <Treinamentos />
                    </ProtectedRoute>
                  }
                />
                
                <Route
                  path="/kaizens"
                  element={
                    <ProtectedRoute requireKPO>
                      <Kaizens />
                    </ProtectedRoute>
                  }
                />
                
                <Route
                  path="/magaleans"
                  element={
                    <ProtectedRoute requireKPO>
                      <Magaleans />
                    </ProtectedRoute>
                  }
                />
                
                {/* Rotas para todos */}
                <Route
                  path="/meus-dados"
                  element={
                    <ProtectedRoute>
                      <MeusDados />
                    </ProtectedRoute>
                  }
                />

                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </div>
          </main>
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;

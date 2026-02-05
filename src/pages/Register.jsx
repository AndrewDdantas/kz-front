import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.local';
import './Login.css';

export default function Register() {
  const [formData, setFormData] = useState({
    matricula: '',
    nome: '',
    email: '',
    senha: '',
    confirmarSenha: '',
    cargo: '',
    setor: '',
    filial: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validações
    if (formData.senha !== formData.confirmarSenha) {
      setError('As senhas não coincidem');
      return;
    }

    if (formData.senha.length < 6) {
      setError('A senha deve ter no mínimo 6 caracteres');
      return;
    }

    setLoading(true);

    const { confirmarSenha, ...registerData } = formData;
    const result = await register(registerData);
    
    if (result.success) {
      alert('Cadastro realizado com sucesso! Faça login para continuar.');
      navigate('/login');
    } else {
      // Se o erro for sobre matrícula já cadastrada com senha, redirecionar para login
      if (result.error?.includes('já possui cadastro ativo')) {
        setError(result.error + ' Redirecionando para o login...');
        setTimeout(() => navigate('/login'), 2000);
      } else {
        setError(result.error);
      }
    }
    
    setLoading(false);
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-box" style={{ maxWidth: '500px' }}>
          <div className="login-header">
            <h1>SMC</h1>
            <p>Criar Conta ou Primeiro Acesso</p>
            <div style={{ 
              fontSize: '0.75rem', 
              color: 'var(--text-muted)', 
              marginTop: '0.5rem',
              lineHeight: '1.4'
            }}>
              Se você foi cadastrado por um KPO, use sua matrícula<br />
              para completar seu cadastro
            </div>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            {error && (
              <div className="alert alert-error">
                {error}
              </div>
            )}

            <div className="form-group">
              <label htmlFor="matricula">Matrícula *</label>
              <input
                type="text"
                id="matricula"
                name="matricula"
                value={formData.matricula}
                onChange={handleChange}
                placeholder="Digite sua matrícula"
                required
                autoFocus
              />
            </div>

            <div className="form-group">
              <label htmlFor="nome">Nome Completo *</label>
              <input
                type="text"
                id="nome"
                name="nome"
                value={formData.nome}
                onChange={handleChange}
                placeholder="Digite seu nome completo"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="seu.email@empresa.com"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="cargo">Cargo</label>
                <input
                  type="text"
                  id="cargo"
                  name="cargo"
                  value={formData.cargo}
                  onChange={handleChange}
                  placeholder="Ex: Analista"
                />
              </div>

              <div className="form-group">
                <label htmlFor="setor">Setor</label>
                <input
                  type="text"
                  id="setor"
                  name="setor"
                  value={formData.setor}
                  onChange={handleChange}
                  placeholder="Ex: Operações"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="filial">Filial</label>
              <input
                type="text"
                id="filial"
                name="filial"
                value={formData.filial}
                onChange={handleChange}
                placeholder="Ex: Matriz"
              />
            </div>

            <div className="form-group">
              <label htmlFor="senha">Senha *</label>
              <input
                type="password"
                id="senha"
                name="senha"
                value={formData.senha}
                onChange={handleChange}
                placeholder="Mínimo 6 caracteres"
                required
                minLength={6}
              />
            </div>

            <div className="form-group">
              <label htmlFor="confirmarSenha">Confirmar Senha *</label>
              <input
                type="password"
                id="confirmarSenha"
                name="confirmarSenha"
                value={formData.confirmarSenha}
                onChange={handleChange}
                placeholder="Digite a senha novamente"
                required
                minLength={6}
              />
            </div>

            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={loading}
              style={{ width: '100%', marginTop: '0.5rem' }}
            >
              {loading ? 'Cadastrando...' : 'Criar Conta'}
            </button>
          </form>

          <div className="login-footer">
            <p className="text-muted">
              Já tem uma conta?{' '}
              <Link to="/login" style={{ color: 'var(--accent-primary)', textDecoration: 'none' }}>
                Fazer Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

# Frontend - Sistema de Melhoria Contínua

Sistema com suporte para autenticação **Local (JWT)** ou **Keycloak**.

## 🚀 Como usar

### Modo Local (JWT) - RECOMENDADO

```bash
# Alternar para modo local
npm run local

# Ou iniciar direto em modo local
npm run dev:local
```

**Login:**
- **Regular:** 100001 / senha123
- **KPO:** 100002 / senha123

### Modo Keycloak

```bash
# Alternar para modo Keycloak
npm run keycloak

# Ou iniciar direto em modo Keycloak
npm run dev:keycloak
```

### Modo Normal (usar configuração atual)

```bash
npm run dev
```

## 📁 Arquivos criados

**Autenticação Local:**
- `src/main.local.jsx` - Entry point sem Keycloak
- `src/App.local.jsx` - App component
- `src/contexts/AuthContext.local.jsx` - Context de autenticação JWT
- `src/components/ProtectedRoute.local.jsx` - Proteção de rotas
- `src/components/Navbar.local.jsx` - Navbar
- `src/services/api.local.js` - API service com JWT
- `src/pages/Login.jsx` - Página de login
- `src/pages/Login.css` - Estilos do login

**Scripts:**
- `switch-auth.sh` - Script para alternar entre modos

## 🔄 Funcionamento

O script `switch-auth.sh` alterna os arquivos principais:
- Copia `main.local.jsx` → `main.jsx`
- Copia `App.local.jsx` → `App.jsx`
- Preserva versões anteriores como `.keycloak.jsx`

## 📦 Dependências

Não é necessário instalar novas dependências! O sistema usa:
- `axios` (já instalado)
- `react-router-dom` (já instalado)

As dependências do Keycloak (`@react-keycloak/web` e `keycloak-js`) não são necessárias no modo local.

## 🎨 Páginas Integration

As páginas existentes já funcionam com o novo sistema:
- Dashboard
- Funcionários
- Treinamentos
- Kaizens
- Magaleans
- Meus Dados

Todas as requisições agora incluem automaticamente o token JWT no header `Authorization`.

## 🔐 API Backend

O backend está configurado em:
```
http://localhost:8000/api
```

Endpoints de autenticação:
- `POST /api/auth/register` - Registro
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Dados do usuário
- `PUT /api/auth/me` - Atualizar perfil
- `POST /api/auth/change-password` - Alterar senha

# Sistema de Melhoria Contínua - Frontend

Interface web desenvolvida com React para o sistema de gestão de melhoria contínua.

## Instalação

```bash
npm install
```

## Executar em Desenvolvimento

```bash
npm run dev
```

Acesse: http://localhost:3000

## Build para Produção

```bash
npm run build
```

Os arquivos otimizados serão gerados na pasta `dist/`.

## Páginas

- **Dashboard**: Visão geral das metas dos KPOs
- **Funcionários**: Gerenciamento de funcionários
- **Treinamentos**: Gerenciamento de treinamentos Yellow Belt
- **Kaizens**: Gerenciamento de projetos Kaizen
- **Magaleans**: Gerenciamento de projetos Magalean

## Estrutura

```
src/
├── components/     # Componentes reutilizáveis
│   └── Navbar.jsx
├── pages/          # Páginas da aplicação
│   ├── Dashboard.jsx
│   ├── Funcionarios.jsx
│   ├── Treinamentos.jsx
│   ├── Kaizens.jsx
│   └── Magaleans.jsx
├── services/       # Serviços de API
│   └── api.js
├── App.jsx         # Componente principal
└── main.jsx        # Entry point
```

## Tecnologias

- React 18
- React Router DOM
- Axios
- Vite

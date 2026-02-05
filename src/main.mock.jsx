import React from 'react';
import ReactDOM from 'react-dom/client';
import { setupInterceptors } from './services/api.mock';
import { AuthProvider } from './contexts/AuthContext.mock';
import App from './App.jsx';

// Setup dos interceptors da API (modo mock)
setupInterceptors();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>,
);

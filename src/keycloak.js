import Keycloak from 'keycloak-js';

// Configuração do Keycloak
const keycloak = new Keycloak({
  url: 'http://localhost:8080',
  realm: 'melhoria-continua',
  clientId: 'melhoria-continua-frontend',
});

export default keycloak;

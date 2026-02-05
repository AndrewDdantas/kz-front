#!/bin/bash

# Script para alternar entre autenticação local (JWT) e Keycloak

MODE=$1

if [ "$MODE" == "local" ]; then
    echo "🔄 Alternando para autenticação LOCAL (JWT)..."
    
    # Fazer backup dos arquivos atuais se existirem
    [ -f src/main.jsx ] && cp src/main.jsx src/main.keycloak.jsx
    [ -f src/App.jsx ] && cp src/App.jsx src/App.keycloak.jsx
    
    # Copiar arquivos locais
    cp src/main.local.jsx src/main.jsx
    cp src/App.local.jsx src/App.jsx
    
    echo "✅ Modo LOCAL ativado!"
    echo ""
    echo "Agora você pode fazer login com:"
    echo "  - Matrícula: 100000 / Senha: senha123 (GESTOR)"
    echo "  - Matrícula: 100002 / Senha: senha123 (KPO)"
    echo "  - Matrícula: 100001 / Senha: senha123 (Regular)"
    echo ""
    echo "Execute: npm run dev"
    
elif [ "$MODE" == "keycloak" ]; then
    echo "🔄 Alternando para autenticação KEYCLOAK..."
    
    # Restaurar arquivos do Keycloak
    if [ -f src/main.keycloak.jsx ]; then
        cp src/main.keycloak.jsx src/main.jsx
        cp src/App.keycloak.jsx src/App.jsx
        echo "✅ Modo KEYCLOAK ativado!"
    else
        echo "❌ Arquivos do Keycloak não encontrados!"
        echo "Os arquivos originais foram preservados."
    fi
    
else
    echo "Uso: ./switch-auth.sh [local|keycloak]"
    echo ""
    echo "  local     - Usar autenticação JWT local"
    echo "  keycloak  - Usar autenticação Keycloak"
    exit 1
fi

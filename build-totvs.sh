#!/bin/bash

# Script para build e teste da imagem TOTVS
# Uso: ./build-totvs.sh [tag]

set -e

# Configurações
IMAGE_NAME="integrador-totvs"
TAG=${1:-"latest"}
FULL_IMAGE_NAME="${IMAGE_NAME}:${TAG}"

echo "🚀 Iniciando build da imagem TOTVS..."
echo "📦 Imagem: ${FULL_IMAGE_NAME}"

# Build da imagem
echo "🔨 Executando build..."
docker build --build-arg APP=totvs -t ${FULL_IMAGE_NAME} .

echo "✅ Build concluído!"
echo "📋 Imagens disponíveis:"
docker images | grep ${IMAGE_NAME}

echo ""
echo "🧪 Para testar a imagem, execute:"
echo "docker run --rm -it \\"
echo "  -e DB_HOST=127.0.0.1 \\"
echo "  -e DB_USERNAME=postgres \\"
echo "  -e DB_PASSWORD=12345 \\"
echo "  -e DB_DATABASE=patrimoniodb \\"
echo "  -e DB_PORT=5432 \\"
echo "  -e DB_ENABLE_LOG=false \\"
echo "  -e IS_DEV=true \\"
echo "  -e CARGA_INICIAL_TOTVS=true \\"
echo "  -e INTEGRADOR_TOTVS_IS_DISABLED=false \\"
echo "  -e TOTVS_INTERVAL_CRON_EXPRESSION='*/10 * * * * *' \\"
echo "  -e URL_INTEGRACAO_TOTVS=https://portal.senarms.org.br/SenarComprovaV2/api/Totvs/Patrimonio \\"
echo "  -e INTEGRACAO_TOTVS_HASH=B13554A4082021FC6F798AEF58295649 \\"
echo "  -e PATRIMONIO_URL=http://host.docker.internal:9000 \\"
echo "  -e PATRIMONIO_DEFAULT_TOKEN='eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJkYXRhYmFzZV9pZCI6NTIsInVuaWRhZGVfaWQiOjIyOSwidXNlcl9pZCI6MjY2LCJpc3MiOiJBdHVhbGl6YSBQYXRyaW1vbmlvIn0.E1N8Cxd7iZzWvhwsCs4XMBV2JeMPx3FB-P1JTU9oEwA' \\"
echo "  -e INTEGRACAO_API_RESPONSAVEL=api/integracao/responsaveis?page=1&rpp=9999 \\"
echo "  -e INTEGRACAO_API_FORNECEDOR=api/integracao/fornecedores?page=1&rpp=9999 \\"
echo "  -e INTEGRACAO_API_MASCARA=api/integracao/mascaras?page=1&rpp=9999 \\"
echo "  -e INTEGRACAO_API_PATRIMONIO=api/integracao/patrimonios?page=1&rpp=9999 \\"
echo "  -e INTEGRACAO_API_LOCALIZACAO=api/integracao/localizacoes?page=1&rpp=9999 \\"
echo "  -e PATRIMONIO_DEFAULT_CREATED_BY='INTEGRADOR_TOTVS' \\"
echo "  -e PATRIMONIO_DEFAULT_LOCALIZACAO_PAI_ID=0 \\"
echo "  -e PATRIMONIO_INSERT_TIPO_AQUISICOES_MAX_LENGTH=500 \\"
echo "  -e API_KEY=7cbf50f1-bbd8-48c3-aca4-f1d25b54f13f \\"
echo "  -p 3001:3001 \\"
echo "  ${FULL_IMAGE_NAME}"

echo ""
echo "🐳 Ou use o docker-compose:"
echo "1. Copie o arquivo env.example para .env"
echo "2. Ajuste as variáveis conforme necessário"
echo "3. Execute: docker-compose up totvs"

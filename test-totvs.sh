#!/bin/bash

# Script para testar a imagem TOTVS localmente
# Uso: ./test-totvs.sh

set -e

IMAGE_NAME="integrador-totvs:latest"

echo "🧪 Testando imagem TOTVS localmente..."
echo "📦 Imagem: ${IMAGE_NAME}"

# Verificar se a imagem existe
if ! docker images | grep -q "integrador-totvs"; then
    echo "❌ Imagem não encontrada. Execute primeiro: ./build-totvs.sh"
    exit 1
fi

echo "🚀 Iniciando container de teste..."

# Executar container de teste
docker run --rm -it \
  --name totvs-test \
  -e DB_HOST=host.docker.internal \
  -e DB_USERNAME=postgres \
  -e DB_PASSWORD=12345 \
  -e DB_DATABASE=patrimoniodb \
  -e DB_PORT=5432 \
  -e DB_ENABLE_LOG=true \
  -e IS_DEV=true \
  -e CARGA_INICIAL_TOTVS=true \
  -e INTEGRADOR_TOTVS_IS_DISABLED=false \
  -e TOTVS_INTERVAL_CRON_EXPRESSION="*/10 * * * * *" \
  -e URL_INTEGRACAO_TOTVS=https://portal.senarms.org.br/SenarComprovaV2/api/Totvs/Patrimonio \
  -e INTEGRACAO_TOTVS_HASH=B13554A4082021FC6F798AEF58295649 \
  -e PATRIMONIO_URL=http://host.docker.internal:9000 \
  -e PATRIMONIO_DEFAULT_TOKEN='eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJkYXRhYmFzZV9pZCI6NTIsInVuaWRhZGVfaWQiOjIyOSwidXNlcl9pZCI6MjY2LCJpc3MiOiJBdHVhbGl6YSBQYXRyaW1vbmlvIn0.E1N8Cxd7iZzWvhwsCs4XMBV2JeMPx3FB-P1JTU9oEwA' \
  -e INTEGRACAO_API_RESPONSAVEL=api/integracao/responsaveis?page=1&rpp=9999 \
  -e INTEGRACAO_API_FORNECEDOR=api/integracao/fornecedores?page=1&rpp=9999 \
  -e INTEGRACAO_API_MASCARA=api/integracao/mascaras?page=1&rpp=9999 \
  -e INTEGRACAO_API_PATRIMONIO=api/integracao/patrimonios?page=1&rpp=9999 \
  -e INTEGRACAO_API_LOCALIZACAO=api/integracao/localizacoes?page=1&rpp=9999 \
  -e PATRIMONIO_DEFAULT_CREATED_BY='INTEGRADOR_TOTVS' \
  -e PATRIMONIO_DEFAULT_LOCALIZACAO_PAI_ID=0 \
  -e PATRIMONIO_INSERT_TIPO_AQUISICOES_MAX_LENGTH=500 \
  -e API_KEY=7cbf50f1-bbd8-48c3-aca4-f1d25b54f13f \
  -p 3001:3001 \
  ${IMAGE_NAME}

echo "✅ Teste concluído!"

#!/bin/bash

docker run -it --rm \
  -e DB_DATABASE='patrimoniodb' \
  -e DB_ENABLE_LOG='true' \
  -e DB_HOST='homolog-pg.cjpkgnvtacsc.us-east-1.rds.amazonaws.com' \
  -e DB_PASSWORD='NS5uqyEsBzcZkVTVNyTU' \
  -e DB_PORT='5432' \
  -e DB_USERNAME='postgres' \
  -e MXM_ENVIRONMENT_NAME='SESCMSHOM' \
  -e MXM_INTERVAL_CRON_EXPRESSION='0 0-23/1 * * *' \
  -e MXM_LOGIN='INTEGRAMXMAPI' \
  -e MXM_SENHA='!61Ch2R7HqNf' \
  -e MXM_URL='https://sescmshom.mxmwebmanager.com.br/webmanager/api/InterfacedoPatrimonio' \
  -e PATRIMONIO_DEFAULT_CREATED_BY='Integracao-MXM' \
  -e PATRIMONIO_DEFAULT_DATABASE_ID='999' \
  --name integrador_mxm registry.labtrack.cloud/atualiza/integrador/mxm:latest
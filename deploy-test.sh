#!/bin/bash

APP=$1

export DOCKER_IMAGE_MULTI_ARCH=true

export KUBERNETES_NAMESPACE=production
export DEPLOY_INTEGRADOR=integrador-api
export DEPLOY_MXM=mxm-api

# Database Setup
export DB_PORT=5432
export DB_HOST=sescdn-atualiza.cfogoskqynev.sa-east-1.rds.amazonaws.com
export DB_NAME=postgres
export DB_USER=postgres
export DB_PASS=WLrzKQgmFJLkCjeC

export DB_SYNC=false

export DB_LOGGING=true

export PASSWORD_MIN=8
export PASSWORD_MAX=100
export HASH_SALT=OOOOOOOOOOOOOOOOOO
export JWT_SECRET=DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD

# Admin
export INTEGRADOR_PORT=3001

#Student
export STUDENT_PORT=3001

export ARCH=$(uname -m)

## Subistuição de variável. Se amd64 usa arm, se arm usa amd.
#export ARCH=${ARCH/x86_64/arm64}
#export ARCH=${ARCH/aarch64/amd64}
#
#export BUILDER_NAME=builder-$ARCH
#
#HAS_BUILDER=$(docker buildx ls | grep $BUILDER_NAME | wc -l)
#
#if [ ${HAS_BUILDER} -eq 0 ]; then
#    docker buildx create --use \
#        --bootstrap \
#        --name=$BUILDER_NAME \
#        --driver=docker-container \
#        --platform=linux/$ARCH \
#        --node=$BUILDER_NAME \
#        --driver-opt=network=host \
#        --buildkitd-flags '--debug --allow-insecure-entitlement network.host'
#fi

#helm repo add atualiza-sesc https://charts.sesc.atualizasistemas.io --username museum --password ehwZxLrzSIaq
#helm repo update

rm -f tmp*.yaml

if [[ $APP == "integrador" || -z $APP ]]; then
    echo "Deploy Integrador"

    # docker buildx build --push --platform "linux/amd64","linux/arm64" --provenance false --build-arg APP=admin -t registry.labtrack.cloud/go2dev-projetos/go-admin-api:admin --network host --no-cache .
    envsubst <configs/kubernetes/test-integrador.yaml >tmp-integrador.yaml

    CHART_INSTALED_INTEGRADOR=$(helm list -n $KUBERNETES_NAMESPACE -a -q -f "^${DEPLOY_INTEGRADOR}$" | wc -l)

    if [ ${CHART_INSTALED_INTEGRADOR} -eq 0 ]; then
        echo "Instalando deploy $DEPLOY_INTEGRADOR"
        helm install $DEPLOY_INTEGRADOR -f "tmp-integrador.yaml" --namespace $KUBERNETES_NAMESPACE atualiza-sesc/nodejs --version 2.0 --atomic --wait --timeout 120s
        exit 0
    else
        echo "Atualizando deploy $DEPLOY_INTEGRADOR"
        helm upgrade --history-max 0 $DEPLOY_INTEGRADOR -f "tmp-integrador.yaml" --namespace $KUBERNETES_NAMESPACE atualiza-sesc/nodejs --version 2.0 --atomic --wait --timeout 120s
    fi
fi

if [[ $APP == "mxm" || -z $APP ]]; then
    echo "Deploy mxm"
    # docker buildx build --push --platform "linux/amd64","linux/arm64" --provenance false --build-arg APP=student -t registry.labtrack.cloud/go2dev-projetos/go-admin-api:student --network host --no-cache .
    envsubst <configs/kubernetes/test-mxm.yaml >tmp-mxm.yaml

    CHART_INSTALED_STUDENT=$(helm list -n $KUBERNETES_NAMESPACE -a -q -f "^${DEPLOY_MXM}$" | wc -l)

    if [ ${CHART_INSTALED_STUDENT} -eq 0 ]; then
        echo "Instalando deploy $DEPLOY_MXM"
        helm install $DEPLOY_MXM -f "tmp-mxm.yaml" --namespace $KUBERNETES_NAMESPACE atualiza-sesc/nodejs --version 2.0 --atomic --wait --timeout 120s
        exit 0
    else
        echo "Atualizando deploy $DEPLOY_MXM"
        helm upgrade --history-max 0 $DEPLOY_MXM -f "tmp-mxm.yaml" --namespace $KUBERNETES_NAMESPACE atualiza-sesc/nodejs --version 2.0 --atomic --wait --timeout 120s
    fi
fi

# helm repo add go2dev https://charts.go2dev.cloud --username museum --password 3L1dQNBHZZT2
#helm repo add atualiza-sesc https://charts.sesc.atualizasistemas.io --username museum --password ehwZxLrzSIaq
#helm repo update
# helm install integrador-api -f "tmp.yaml" --namespace test atualiza-sesc/nodejs --version 2.0 --atomic --wait --timeout 120s
# helm upgrade -i integrador-api -n test -f configs/kubernetes/test-admin.yaml --version 2.0

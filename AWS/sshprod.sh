#!/bin/bash

# IP=$1

# if [ -z "$IP" ]
# then
#     echo "Informe o IP (Exemplo: ./sshprod.sh 34.111.432.122)";
#     exit 1;
# fi

echo "SSH connecting $IP"

chmod 400 atualiza-integrador-prod.pem

ssh -i atualiza-integrador-prod.pem ec2-user@44.216.30.60

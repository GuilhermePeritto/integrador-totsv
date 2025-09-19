#!/bin/bash

docker build --build-arg APP=integrador -t integrador .


docker build --build-arg APP=mxm -t mxm .

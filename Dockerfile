FROM node:18.18.2-alpine3.18 AS build

ARG APP

WORKDIR /build

COPY package.json .
COPY package-lock.json .

RUN npm ci

COPY . .

RUN npm run build $APP


FROM node:18.18.2-alpine3.18 AS production

ARG APP

WORKDIR /app

ENV NODE_ENV=production

COPY package.json .
COPY package-lock.json .

RUN npm ci --only-prod

COPY --from=build /build/dist/apps/$APP .

CMD ["node", "main.js"]
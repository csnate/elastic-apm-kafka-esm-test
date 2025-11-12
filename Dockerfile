FROM node:22 AS base

WORKDIR /usr/src/app

COPY . .

RUN npm set audit false
RUN npm install --ignore-scripts --silent --unsafe-perm --no-progress
RUN npm run build

CMD ["npm", "run", "serve"]
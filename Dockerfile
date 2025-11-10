FROM node:22-alpine AS base
WORKDIR /usr/src/app

COPY . .

CMD ["npm", "run", "build"]
FROM node:24-trixie-slim

RUN apt-get update \
    && apt-get upgrade -y \
    && npm install --global npm@latest \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev\
    && rm -rf /usr/local/lib/node_modules/npm \
    && rm -f /usr/local/bin/npm /usr/local/bin/npxs

COPY --chown=node:node . .

USER node

EXPOSE 3000

CMD ["node", "src/server.js"]
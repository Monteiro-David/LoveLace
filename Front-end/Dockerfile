FROM node:24-trixie-slim

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY --chown=node:node . .
RUN npm run build

USER node

EXPOSE 5173

CMD [ "npx", "vite", "preview", "--host", "0.0.0.0", "--port", "5173"]
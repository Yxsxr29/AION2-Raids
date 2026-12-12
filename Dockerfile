FROM node:24-bookworm-slim
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN npm install --global pnpm@11.25.0 && pnpm install --prod --frozen-lockfile
COPY bot.js characters.js ./
RUN mkdir /app/data && chown node:node /app/data
USER node
CMD ["node", "bot.js"]

FROM node:20-alpine AS build
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci || npm i --legacy-peer-deps
COPY tsconfig.json ./
COPY src ./src
RUN npm run build

FROM mcr.microsoft.com/playwright:v1.45.0-jammy
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/dist ./dist
COPY package.json package-lock.json* ./
RUN npm ci --omit=dev || npm i --omit=dev --legacy-peer-deps
RUN mkdir -p artifacts
VOLUME ["/app/artifacts"]
CMD ["node","dist/worker.js"]

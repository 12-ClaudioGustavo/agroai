# Base Dockerfile for development
FROM node:20-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Copy package files
COPY package.json package-lock.json* ./
COPY turbo.json ./

# Copy workspace packages
COPY apps/backend/package.json ./apps/backend/
COPY apps/frontend/package.json ./apps/frontend/
COPY packages/shared/package.json ./packages/shared/
COPY packages/ai/package.json ./packages/ai/

RUN npm ci

# Build shared package
FROM base AS build-shared
WORKDIR /app/packages/shared
COPY --from=deps /app/node_modules ./node_modules
COPY packages/shared/package.json ./
COPY packages/shared/tsconfig.json ./
COPY packages/shared/src ./src
RUN npm run build

# Build AI package
FROM base AS build-ai
WORKDIR /app/packages/ai
COPY --from=deps /app/node_modules ./node_modules
COPY --from=build-shared /app/packages/shared/dist ./node_modules/@agroia/shared
COPY packages/ai/package.json ./
COPY packages/ai/tsconfig.json ./
COPY packages/ai/src ./src
RUN npm run build

# Build backend
FROM base AS build-backend
WORKDIR /app/apps/backend
COPY --from=deps /app/node_modules ./node_modules
COPY --from=build-shared /app/packages/shared/dist ./node_modules/@agroia/shared
COPY apps/backend/package.json ./
COPY apps/backend/tsconfig.json ./
COPY apps/backend/prisma ./prisma
COPY apps/backend/src ./src
RUN npm run build
RUN npx prisma generate

# Build frontend
FROM base AS build-frontend
WORKDIR /app/apps/frontend
COPY --from=deps /app/node_modules ./node_modules
COPY --from=build-shared /app/packages/shared/dist ./node_modules/@agroia/shared
COPY --from=build-ai /app/packages/ai/dist ./node_modules/@agroia/ai
COPY apps/frontend/package.json ./
COPY apps/frontend/tsconfig.json ./
COPY apps/frontend/tsconfig.node.json ./
COPY apps/frontend/vite.config.ts ./
COPY apps/frontend/tailwind.config.js ./
COPY apps/frontend/postcss.config.js ./
COPY apps/frontend/index.html ./
COPY apps/frontend/src ./src
RUN npm run build

# Production backend image
FROM base AS backend
WORKDIR /app
RUN apk add --no-cache dumb-init

ENV NODE_ENV=production

COPY --from=build-backend /app/apps/backend/dist ./dist
COPY --from=build-backend /app/apps/backend/prisma ./prisma
COPY --from=build-backend /app/apps/backend/node_modules/.prisma ./node_modules/.prisma
COPY --from=build-backend /app/apps/backend/node_modules/@prisma ./node_modules/@prisma

EXPOSE 3001

CMD ["dumb-init", "node", "dist/server.js"]

# Production frontend image
FROM nginx:alpine AS frontend
COPY --from=build-frontend /app/apps/frontend/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

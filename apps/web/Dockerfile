# Build stage
FROM node:22-alpine AS builder
WORKDIR /app
RUN corepack enable && corepack prepare pnpm@10.30.3 --activate

COPY package.json pnpm-workspace.yaml pnpm-lock.yaml ./
COPY packages/shared/package.json ./packages/shared/
COPY apps/web/package.json ./apps/web/

RUN pnpm install --frozen-lockfile

COPY packages/shared ./packages/shared
COPY apps/web ./apps/web
COPY tsconfig.base.json ./

RUN pnpm --filter @neavyinventory/shared build
RUN pnpm --filter @neavyinventory/web build

# Production stage
FROM node:22-alpine AS production
WORKDIR /app

COPY --from=builder /app/apps/web/dist/web ./dist

ENV NODE_ENV=production
EXPOSE 4200

CMD ["node", "dist/server/server.mjs"]

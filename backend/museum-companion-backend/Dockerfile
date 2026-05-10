FROM node:22-alpine AS builder

WORKDIR /app

RUN corepack enable

COPY package.json pnpm-lock.yaml ./

RUN pnpm config set ignore-scripts false
RUN pnpm install --no-frozen-lockfile --ignore-scripts=false

COPY . .

RUN pnpm prisma generate
RUN pnpm run build


FROM node:22-alpine AS runner

WORKDIR /app

RUN corepack enable

COPY package.json pnpm-lock.yaml ./

RUN pnpm config set ignore-scripts false
RUN pnpm install --prod --no-frozen-lockfile --ignore-scripts=false

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/src/generated ./src/generated
COPY --from=builder /app/prisma.config.ts ./prisma.config.ts
COPY --from=builder /app/nest-cli.json ./nest-cli.json

EXPOSE 3000

CMD ["sh", "-c", "pnpm prisma migrate deploy && pnpm run start:prod"]
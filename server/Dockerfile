# --- Build stage: install deps & generate Prisma client ---
FROM node:22-alpine AS builder
WORKDIR /app

COPY package*.json ./
COPY prisma ./prisma/

RUN npm ci
RUN npx prisma generate

# --- Production stage ---
FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production

# Sharp needs alpine binaries
RUN apk add --no-cache libc6-compat

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/prisma ./prisma
COPY src ./src

# Create upload + DB directories
RUN mkdir -p uploads prisma

EXPOSE 4000

CMD ["sh", "-c", "npx prisma migrate deploy && node src/app.js"]
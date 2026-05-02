# ── Stage 1: Build ─────────────────────────────────────────
FROM node:22-alpine AS builder

WORKDIR /app

# Install dependencies first (leverages Docker cache)
COPY package.json package-lock.json ./
RUN npm ci

# Copy source & build (TS → JS bundle)
COPY . .
RUN npm run build

# ── Stage 2: Serve ─────────────────────────────────────────
FROM node:22-alpine AS production

WORKDIR /app

# Install a lightweight static file server
RUN npm i -g serve

# Copy only the built static files from the builder stage
COPY --from=builder /app/dist ./dist

EXPOSE 3000

# --single enables SPA fallback (all routes → index.html)
CMD ["serve", "--single", "--listen", "3000", "dist"]

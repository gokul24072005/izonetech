# ---------- Stage 1: Build ----------
FROM node:18 AS builder

WORKDIR /app

# Copy ALL files first (except node_modules via .dockerignore)
COPY . .

# Install dependencies properly
RUN npm install

# Build project (vite will work now)
RUN npm run build


# ---------- Stage 2: Production ----------
FROM node:18-alpine

WORKDIR /app

# Copy build output
COPY --from=builder /app/dist ./dist

# Simple server (no npm needed)
RUN apk add --no-cache busybox-extras

EXPOSE 5173

CMD ["httpd", "-f", "-p", "5173", "-h", "dist"]
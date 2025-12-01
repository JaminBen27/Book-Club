# Stage 1: Build the project
FROM node:20-alpine AS build
WORKDIR /build

# Install pnpm
RUN npm install -g pnpm

# Copy dependency files first
COPY package.json pnpm-lock.yaml* ./
RUN pnpm install --frozen-lockfile

# Copy environment file BEFORE build
COPY .env.production .env.production

# Copy the rest of the project
COPY . .

# Disable telemetry + build
ENV NEXT_TELEMETRY_DISABLED=1
RUN pnpm run build


# Stage 2: Runtime container
FROM node:20-alpine
WORKDIR /app

RUN npm install -g pnpm

# Copy build artifacts from builder
COPY --from=build /build/package.json /build/pnpm-lock.yaml ./
COPY --from=build /build/.next ./.next
COPY --from=build /build/public ./public
COPY --from=build /build/node_modules ./node_modules

EXPOSE 3000
CMD ["pnpm", "start"]

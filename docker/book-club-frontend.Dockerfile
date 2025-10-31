# book-club-frontend.Dockerfile - Optimized
# Stage 1: Build the project
FROM node:20-alpine AS build
WORKDIR /build

ARG NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL

# Install pnpm globally
RUN npm install -g pnpm

# Copy only dependency files first for better caching
COPY package.json pnpm-lock.yaml* ./

# Install dependencies with prefer-offline for faster installs
RUN pnpm install --frozen-lockfile --prefer-offline

# Copy the rest of the project
COPY . .

# Build the app with optimizations
ENV NEXT_TELEMETRY_DISABLED=1
RUN pnpm run build

# Stage 2: Run the app
FROM node:20-alpine
WORKDIR /app

# Install pnpm again (for runtime)
RUN npm install -g pnpm

# Copy only necessary files for runtime
# Don't copy everything - this was causing bloat!
COPY --from=build /build/package.json /build/pnpm-lock.yaml ./
COPY --from=build /build/.next ./.next
COPY --from=build /build/public ./public
COPY --from=build /build/node_modules ./node_modules

# Optional: Copy next.config.js if you have one
COPY --from=build /build/next.config.* ./

# Run the app
ENTRYPOINT ["pnpm", "start"]
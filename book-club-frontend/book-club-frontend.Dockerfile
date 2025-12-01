# Stage 1: Build the project
FROM node:20-alpine AS build
WORKDIR /build

# Install pnpm globally
RUN npm install -g pnpm

# Copy only dependency files first
COPY package.json pnpm-lock.yaml* ./

# Install dependencies
RUN pnpm install --frozen-lockfile

# Copy the rest of the project
COPY . .

# Disable Next.js tracking + build
ENV NEXT_TELEMETRY_DISABLED=1
RUN pnpm run build

# Stage 2: Serve the app
FROM node:20-alpine
WORKDIR /app

RUN npm install -g pnpm

# Copy runtime files only
COPY --from=build /build/package.json /build/pnpm-lock.yaml ./
COPY --from=build /build/.next ./.next
COPY --from=build /build/public ./public
COPY --from=build /build/node_modules ./node_modules

EXPOSE 3000

ENTRYPOINT ["pnpm", "start"]

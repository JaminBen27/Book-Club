# Stage 1: Build the project
FROM node:20-alpine AS build
WORKDIR /build

RUN npm install -g pnpm

# Copy dependencies first
COPY package.json pnpm-lock.yaml* ./
RUN pnpm install --frozen-lockfile

# Copy everything else including env
COPY . .

ENV NEXT_PUBLIC_API_URL="http://136.111.29.216 :3000" \
    NEXT_TELEMETRY_DISABLED=1

# Build Next.js for production (bakes env in)
RUN pnpm run build


# Stage 2: Serve the app
FROM node:20-alpine
WORKDIR /app

RUN npm install -g pnpm

COPY --from=build /build/package.json /build/pnpm-lock.yaml ./
COPY --from=build /build/.next ./.next
COPY --from=build /build/public ./public
COPY --from=build /build/node_modules ./node_modules

EXPOSE 3000
ENTRYPOINT ["pnpm", "start"]

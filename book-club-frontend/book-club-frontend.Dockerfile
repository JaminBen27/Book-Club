# Stage 1: Build
FROM node:20-alpine AS build
WORKDIR /build

RUN npm install -g pnpm

COPY package.json pnpm-lock.yaml* ./
RUN pnpm install --frozen-lockfile

COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN pnpm run build

# Stage 2: Run
FROM node:20-alpine
WORKDIR /app
RUN npm install -g pnpm

COPY --from=build /build/package.json /build/pnpm-lock.yaml ./
COPY --from=build /build/.next ./.next
COPY --from=build /build/public ./public
COPY --from=build /build/node_modules ./node_modules

ENV NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}
EXPOSE 3000
CMD ["pnpm", "start"]

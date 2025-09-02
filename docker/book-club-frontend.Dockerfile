# Create a build of the project
FROM node:20 AS build
WORKDIR /build
COPY . .

RUN pnpm install
RUN pnpm run build

# Copy the build artifacts
FROM node:20
WORKDIR /app
COPY --from=build /build .

# Run the app
ENTRYPOINT exec pnpm start
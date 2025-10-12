# Stage 1: Build the project
FROM node:20 AS build
WORKDIR /build

# Install pnpm globally
RUN npm install -g pnpm

# Copy only dependency files first for better caching
COPY package.json pnpm-lock.yaml* ./

# Install dependencies
RUN pnpm install

# Copy the rest of the project
COPY . .

# Build the app
RUN pnpm run build

# Stage 2: Run the app
FROM node:20
WORKDIR /app

# Install pnpm again (for runtime)
RUN npm install -g pnpm

# Copy built app from the build stage
COPY --from=build /build ./

# Run the app
ENTRYPOINT ["pnpm", "start"]
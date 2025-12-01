# book-club-api.Dockerfile - Optimized
# Create a build of the project
FROM gradle:9.0.0-jdk21 AS build
WORKDIR /build

# Copy dependency files first (these change less frequently)
COPY build.gradle settings.gradle gradlew ./
COPY gradle ./gradle

# Download dependencies in a separate layer (will be cached)
RUN ./gradlew dependencies --no-daemon || true

# Now copy source code (changes more frequently)
COPY src ./src

# Run JUnit tests
RUN ./gradlew build -x test --no-daemon

# Build with optimizations
RUN ./gradlew build --no-daemon -p .\
    --parallel \
    --build-cache

# Copy the build artifacts
FROM eclipse-temurin:21-jdk-jammy
WORKDIR /app

# Copy only the JAR file
COPY --from=build /build/build/libs/*.jar app.jar

# Run the app
ENTRYPOINT exec java $JAVA_OPTS -jar app.jar
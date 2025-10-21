# Create a build of the project
FROM gradle:8.10-jdk17 AS build
WORKDIR /app

# Copy Gradle wrapper and configuration files first
COPY gradlew gradlew.bat build.gradle settings.gradle ./
COPY gradle ./gradle

# Make gradlew executable
RUN chmod +x gradlew

# Copy project source
COPY src ./src

# Build the app (no daemon for Docker)
RUN ./gradlew build --no-daemon

# ---------- Stage 2: Run the app ----------
FROM openjdk:17-jdk-slim
WORKDIR /app

# Copy JAR from the build stage
COPY --from=build /app/build/libs/*.jar app.jar

# Expose the API port
EXPOSE 8080

# Run the app
ENTRYPOINT ["java", "-jar", "app.jar"]

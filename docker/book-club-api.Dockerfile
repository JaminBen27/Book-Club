# Use official OpenJDK image
FROM eclipse-temurin:24-jdk

# Set working directory
WORKDIR /app

# Set JAVA_HOME explicitly
ENV JAVA_HOME=/usr/lib/jvm/java-24-temurin
ENV PATH="$JAVA_HOME/bin:$PATH"

# Copy Gradle wrapper and build files first (for caching)
COPY gradlew .
COPY gradle gradle
COPY build.gradle settings.gradle ./

# Copy the rest of the project
COPY . .

# Install dos2unix (fix Windows line endings)
RUN apt-get update && apt-get install -y dos2unix

# Fix permissions and line endings
RUN dos2unix gradlew && chmod +x gradlew

# Run Gradle build (skip tests for now)
#RUN ./gradlew clean build -x test --no-daemon

# Expose port for Spring Boot
EXPOSE 8080

# Run the Spring Boot JAR
CMD ["java", "-jar", "build/bookclub-api-0.0.1-SNAPSHOT.jar"]

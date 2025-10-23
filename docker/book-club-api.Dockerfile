# Create a build of the project
FROM gradle:9.0.0-jdk24 AS build
WORKDIR /build
COPY . .

RUN ./gradlew build --no-daemon -p .

# Copy the build artifacts
FROM openjdk:24
WORKDIR /app
COPY --from=build /build/build/libs/book-club-api-1.0.0-SNAPSHOT.jar app.jar

# Run the app
ENTRYPOINT exec java $JAVA_OPTS -jar app.jar

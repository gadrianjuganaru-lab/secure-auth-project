# Use Eclipse Temurin for better Java 21 support
FROM eclipse-temurin:21-jre-jammy

WORKDIR /app

# Install wait-for-it and curl for health checks
RUN apt-get update && \
    apt-get install -y curl netcat-openbsd && \
    rm -rf /var/lib/apt/lists/*

# Copy wait-for-it script
COPY wait-for-it.sh /wait-for-it.sh
RUN chmod +x /wait-for-it.sh

# Copy the Spring Boot application
COPY target/*.jar app.jar

# Create non-root user for security
RUN useradd -m -u 1001 springuser
USER springuser

EXPOSE 8081

# Health check (optional, main healthcheck is in docker-compose)
HEALTHCHECK --interval=30s --timeout=10s --start-period=60s --retries=3 \
    CMD curl -f http://localhost:8081/actuator/health || exit 1

# Wait for dependencies and start application
CMD ["/wait-for-it.sh", "postgres:5432", "--", "/wait-for-it.sh", "keycloak:8080", "--", "java", "-jar", "app.jar"]
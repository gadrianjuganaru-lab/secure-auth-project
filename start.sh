#!/bin/bash

echo "Building and starting Secure Auth System..."

# Build backend
cd backend
echo "Building Spring Boot application..."
mvn clean package -DskipTests

if [ $? -ne 0 ]; then
    echo "Maven build failed!"
    exit 1
fi

cd ..

# Make wait-for-it executable
chmod +x backend/wait-for-it.sh

# Start with docker-compose
echo "Starting services with Docker Compose..."
docker-compose down
docker-compose up --build

echo "System is starting..."
echo "Keycloak Admin: http://localhost:8080 (admin/admin)"
echo "Backend API: http://localhost:8081"
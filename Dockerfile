# Stage 1: Build the React application
FROM node:20-alpine AS build

WORKDIR /app

# Copy package management files first for caching layers
COPY package*.json ./
RUN npm install

# Copy application files
COPY . .

# Build the app for production (writes to /app/dist)
RUN npm run build

# Stage 2: Serve the application with Nginx
FROM nginx:alpine

# Copy the built assets from the build stage
COPY --from=build /app/dist /usr/share/nginx/html

# Cloud Run expects the container to listen on $PORT, which defaults to 8080.
EXPOSE 8080

# Configure Nginx to listen on port 8080 and route all requests to index.html
RUN sed -i 's/listen  *80;/listen 8080;/g' /etc/nginx/conf.d/default.conf
RUN sed -i '/location \/ {/a \        try_files $uri $uri/ /index.html;' /etc/nginx/conf.d/default.conf

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]

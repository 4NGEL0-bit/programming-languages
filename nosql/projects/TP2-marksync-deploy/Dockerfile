# Node.js LTS base image
FROM node:22-alpine

# Working directory
WORKDIR /app

# Copy the package files
COPY package*.json ./

# Install production dependencies
RUN npm ci --omit=dev

# Copy the source code
COPY . .

# Create the documents folder, owned by the app user
RUN mkdir -p documents && chown -R node:node /app

# Application port
EXPOSE 3000

# Run as a non-root user
USER node

# Start the application
CMD ["node", "server.js"]
# ==============================================================================
# OhmCare Auth API - Dockerfile
# Multi-stage build for optimized production image
# ==============================================================================

# ------------------------------------------------------------------------------
# Stage 1: Build
# ------------------------------------------------------------------------------
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files first (for better layer caching)
COPY package*.json ./

# Install all dependencies (including devDependencies for TypeScript compilation)
RUN npm ci

# Copy TypeScript configuration and source code
COPY tsconfig.json ./
COPY src ./src

# Compile TypeScript to JavaScript
RUN npm run start -- --version 2>/dev/null || npx tsc

# ------------------------------------------------------------------------------
# Stage 2: Production
# ------------------------------------------------------------------------------
FROM node:20-alpine AS production

# Add labels for better container management
LABEL maintainer="OhmCare Team"
LABEL description="OhmCare Auth API - Authentication and Device Management Service"
LABEL version="1.0.0"

# Create non-root user for security
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install only production dependencies
RUN npm ci --only=production && \
    npm cache clean --force

# Copy compiled JavaScript from builder stage
COPY --from=builder /app/dist ./dist

# Change ownership to non-root user
RUN chown -R nodejs:nodejs /app

# Switch to non-root user
USER nodejs

# Environment variables documentation
# Required:
#   MONGODB_URI      - MongoDB connection string (e.g., mongodb://user:pass@host:27017/db)
#   JWTSECRET        - JWT signing secret
#   STORAGE_URL      - MinIO host
#   STORAGE_KEY      - MinIO access key
#   STORAGE_SECRET   - MinIO secret key
# Optional:
#   PORT             - Server port (default: 5051)
#   STORAGE_PORT     - MinIO port (default: 9000)
#   MQTT_HOST        - MQTT broker host
#   MQTT_PORT        - MQTT broker port (default: 1883)
#   MQTT_CLIENTID    - MQTT client ID
#   AGGREGATOR_URL   - Aggregator service URL

# Expose the application port (default: 5051, configurable via PORT env)
EXPOSE 5051

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD node -e "require('http').get('http://localhost:' + (process.env.PORT || 5051) + '/', (r) => process.exit(r.statusCode === 200 || r.statusCode === 404 ? 0 : 1)).on('error', () => process.exit(1))"

# Start the application
CMD ["node", "dist/index.js"]

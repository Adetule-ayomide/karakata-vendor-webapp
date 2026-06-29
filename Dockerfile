# Use Node.js to serve the application
FROM node:20-alpine
WORKDIR /app
# Accept build-time arguments (non-sensitive values only)
ARG NEXT_PUBLIC_API_URL=""
ARG NEXTAUTH_URL=""
ARG API_URL=""
# Make them available as environment variables during build
ENV NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}
ENV NEXTAUTH_URL=${NEXTAUTH_URL}
ENV API_URL=${API_URL}
# Install dependencies
COPY package.json package-lock.json*  ./
RUN npm install next@15.5.7 react@19.1.2 react-dom@19.1.2 --legacy-peer-deps
RUN if [ -f yarn.lock ]; then yarn install --frozen-lockfile; else npm ci --legacy-peer-deps; fi
# Copy the rest of the application
COPY . .
# Build the application
RUN npm run build
# Create non-root user and set permissions
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nextjs -u 1001 && \
    chown -R nextjs:nodejs /app
# Switch to non-root user
USER nextjs
# Expose port 3000
EXPOSE 3000
# Start the Next.js server
CMD ["npm", "start"]
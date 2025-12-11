FROM node:22-alpine

WORKDIR /app

# Install deps first (cached)
COPY package*.json ./
RUN npm install

# Copy source
COPY src ./src

ENV NODE_ENV=development
ENV PORT=5000

# Install nodemon globally for hot reload
RUN npm install -g nodemon

EXPOSE 5000

CMD ["nodemon", "src/index.js"]

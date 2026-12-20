# 1. Base Ubuntu Linux image with Node.js + Playwright 1.66.1 browsers pre-installed
FROM node:22-slim

# 2. Set working directory inside the container
WORKDIR /app

# 3. Copy package files first (caches npm install for faster future builds)
COPY package*.json ./

# 4. Install exact npm dependencies inside the container
RUN npm ci && npm cache clean --force

#5. Install only chromium browser for Playwright (saves space)
RUN npx playwright install --with-deps chromium

# 6. Copy cucumber.js, tsconfig.json, config.properties, and src/
COPY . .

# 6. Create reports directory inside the container
RUN mkdir -p reports

# 7. Default command to run Cucumber-Playwright tests
CMD ["npm", "test"]
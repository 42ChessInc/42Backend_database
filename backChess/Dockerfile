FROM node:20-alpine
WORKDIR /usr/src/app

# Install app dependencies
COPY package*.json ./
RUN npm ci --production

# Copy source
COPY . .

# Build step (if any) - prisma client may need generation
RUN npm run build --if-present || true
RUN npx prisma generate || true

ENV PORT=3000
EXPOSE 3000

CMD ["node", "index.js"]

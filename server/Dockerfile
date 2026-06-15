# Backend image: Node.js + Prisma
FROM node:22-alpine
RUN apk add --no-cache openssl
WORKDIR /app

COPY package*.json ./
COPY prisma ./prisma
RUN npm ci
RUN npx prisma generate

COPY src ./src

EXPOSE 4000
# Make the database tables, then start the server
CMD npx prisma migrate deploy && npm start

FROM node:20-alpine

WORKDIR /usr/src/app

# Install dependencies
COPY package*.json ./
RUN npm install --production --no-audit --progress=false

# Copy app
COPY . .

ENV NODE_ENV=production
EXPOSE 5000

CMD ["npm","run","start"]

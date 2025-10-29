FROM node:20-alpine
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npx sequelize-cli db:migrate || true
EXPOSE 4000
CMD ["npm", "run", "start"]

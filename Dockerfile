FROM node:lts-alpine
LABEL authors="Mike Piot"
WORKDIR /app
COPY . .
RUN npm install && npm run build
USER node
CMD ["npm", "run", "start"]
EXPOSE 8000
FROM node:24-alpine AS builder

WORKDIR /app
COPY package*.json .

RUN npm install

COPY . .

RUN npm run build

FROM nginx:alpine

COPY --from=builder ./app/public/build /usr/share/nginx/html
COPY ./nginx.conf ./etc/nginx/conf.d

EXPOSE 80

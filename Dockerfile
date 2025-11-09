# --- Build Stage ---
FROM node:20-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm install

RUN npm install -g @angular/cli

COPY . .

RUN ng build

# --- Runtime Stage ---
FROM nginx:latest

RUN rm -rf /usr/share/nginx/html/*

COPY --from=build /app/dist/TasmotaUI/browser /usr/share/nginx/html

EXPOSE 80



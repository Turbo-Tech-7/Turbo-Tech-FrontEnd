FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

ARG VITE_BACK_URL
ARG VITE_ROBO_URL
ENV VITE_BACK_URL=$VITE_BACK_URL
ENV VITE_ROBO_URL=$VITE_ROBO_URL

RUN npm run build

FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
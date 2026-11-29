# Etapa 1: compilar la aplicación Angular (Node 24.15+ requerido por Angular 22)
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npx ng build --configuration production

# Etapa opcional de pruebas: docker build --target test .
FROM build AS test
RUN npx ng test --watch=false

# Etapa 2: servir los archivos estáticos con nginx
FROM nginx:alpine
COPY --from=build /app/dist/gestor-cursos-web/browser /usr/share/nginx/html
EXPOSE 80

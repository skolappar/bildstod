# The build and the server as two small images: the platform's general build environment holds 3.3 GB
# and took most of a build's fifteen minutes to unpack.
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json ./
RUN npm install --no-audit --no-fund
COPY . .
RUN npm run build

# The server has no packages of its own, and the pages it draws are bundled (dist-server).
FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production PORT=8080
COPY package.json *.js ./
COPY src/lib ./src/lib
COPY --from=build /app/dist-server ./dist-server
COPY --from=build /app/dist ./dist
CMD ["node", "server.js"]

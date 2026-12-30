# The build and the server as two small images: the platform's general build environment holds 3.3 GB
# and took most of a build's fifteen minutes to unpack.
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json ./
RUN npm install --no-audit --no-fund
COPY . .
RUN npm run build

# The server's one package is what draws PNGs when they are asked for (png.js); the pages are bundled (dist-server).
FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production PORT=8080
COPY package.json *.js ./
COPY src/lib ./src/lib
COPY --from=build /app/node_modules/@resvg ./node_modules/@resvg
COPY --from=build /app/dist-server ./dist-server
COPY --from=build /app/dist ./dist
CMD ["node", "server.js"]

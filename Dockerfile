FROM node:24-slim AS release

RUN apt update
RUN apt install -y git

WORKDIR /app

# Copy package files for dependency installation
COPY package.json package-lock.json* ./

# Install dependencies using npm (include devDependencies so `tsx` is available
# for `npm run migrate:latest` at container start).
RUN npm ci

COPY . .
RUN chmod +x /app/docker-entrypoint.sh
RUN npm run build

# Run as the base image's unprivileged "node" user (uid 1000), not root.
# The app tree stays root-owned and read-only to it. At runtime the server
# writes only to /app/logs (winston log files), /app/uploads (multer upload
# temp files, cleaned by tasks/timers.ts) and /tmp (game-data import
# extraction; tsx's cache during migrations); npm uses /home/node/.npm.
# A non-root process can't bind ports below 1024: BACKEND_PORT must be
# 1024 or higher (or the runtime must allow unprivileged low ports).
RUN mkdir -p /app/logs /app/uploads && chown node:node /app/logs /app/uploads
USER node

# The commit this image is built from (the deploy workflow passes it). The
# server reports it to Bugsnag as appVersion, matching the source maps the
# workflow uploads. Declared last so it doesn't bust the layers above.
ARG GIT_SHA
ENV APP_VERSION=${GIT_SHA}

ENTRYPOINT ["/app/docker-entrypoint.sh"]
EXPOSE 80:80
EXPOSE 443:443

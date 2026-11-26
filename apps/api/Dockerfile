FROM node:22-alpine AS build
RUN corepack enable
WORKDIR /app
COPY . .
RUN pnpm install --frozen-lockfile
RUN pnpm --filter @protatva/contracts --filter @protatva/events --filter @protatva/api build
# `pnpm deploy` writes a self-contained tree: this package, its built workspace
# dependencies, and production node_modules only. Nothing else ships.
RUN pnpm --filter @protatva/api deploy --prod /out

FROM node:22-alpine AS run
RUN apk add --no-cache curl
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /out /app
EXPOSE 4000
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s \
  CMD curl -fsS http://localhost:4000/api/health || exit 1
CMD ["node", "dist/main.js"]

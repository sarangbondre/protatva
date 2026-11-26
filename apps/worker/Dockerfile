FROM node:22-alpine AS build
RUN corepack enable
WORKDIR /app
COPY . .
RUN pnpm install --frozen-lockfile
RUN pnpm --filter @protatva/events --filter @protatva/worker build
RUN pnpm --filter @protatva/worker deploy --prod /out

FROM node:22-alpine AS run
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /out /app
CMD ["node", "dist/index.js"]

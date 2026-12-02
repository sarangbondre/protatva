FROM node:22-alpine AS build
RUN corepack enable
WORKDIR /app
COPY . .
RUN pnpm install --frozen-lockfile
RUN pnpm --filter @protatva/contracts build

# NEXT_PUBLIC_* values are inlined into the client bundle at build time, so
# they have to arrive as build arguments. Passing them through `env_file` at
# run time does nothing — the bundle is already written, and the storefront
# would quietly decide it has no API and offer an email address instead.
ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_FSSAI_LICENCE
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_FSSAI_LICENCE=$NEXT_PUBLIC_FSSAI_LICENCE
RUN test -n "$NEXT_PUBLIC_API_URL" || (echo "NEXT_PUBLIC_API_URL build arg is required" && exit 1)

RUN pnpm --filter @protatva/storefront build

# Next's standalone output carries its own minimal node_modules, so the
# runtime image never sees the workspace or any dev dependency.
FROM node:22-alpine AS run
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0
COPY --from=build /app/apps/storefront/.next/standalone ./
COPY --from=build /app/apps/storefront/.next/static ./apps/storefront/.next/static
COPY --from=build /app/apps/storefront/public ./apps/storefront/public
EXPOSE 3000
CMD ["node", "apps/storefront/server.js"]

# BackSkill site: TanStack Start (SSR) built to a self-contained Nitro Node server.
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
# Canonical/hreflang/sitemap base URL is baked in at build time.
ARG VITE_SITE_URL=https://www.backskill.com
# Look and feel: default theme, motion pack, and whether the temporary theme picker is shown
ARG VITE_DEFAULT_THEME=default
ARG VITE_DEFAULT_MOTION=
ARG VITE_THEME_PICKER=1
ENV VITE_SITE_URL=$VITE_SITE_URL VITE_DEFAULT_THEME=$VITE_DEFAULT_THEME VITE_DEFAULT_MOTION=$VITE_DEFAULT_MOTION VITE_THEME_PICKER=$VITE_THEME_PICKER
RUN npm run check:content && npm run build

FROM node:22-alpine AS run
WORKDIR /app
ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=3000 \
    LEADS_DIR=/data
COPY --from=build --chown=node:node /app/.output ./.output
RUN mkdir -p /data && chown node:node /data
USER node
EXPOSE 3000
VOLUME ["/data"]
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s CMD wget -qO- http://127.0.0.1:3000/robots.txt >/dev/null || exit 1
CMD ["node", ".output/server/index.mjs"]

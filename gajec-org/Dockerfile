
# Stage 1: Build the React + Vite application
FROM node:22-alpine AS build

WORKDIR /app

# Copy dependency files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy the source code
COPY . .

# Cloudflare Turnstile
ARG VITE_TURNSTILE_SITE_KEY="0x4AAAAAAFy6OJ3NyOOAev8q"
ENV VITE_TURNSTILE_SITE_KEY=$VITE_TURNSTILE_SITE_KEY

# Build the production application
RUN npm run build

# Stage 2: Serve the built application with Nginx
FROM nginx:alpine

# Copy the Vite production build
COPY --from=build /app/dist /usr/share/nginx/html

COPY nginx.conf /etc/nginx/templates/default.conf.template
COPY nginx-backend.conf /etc/nginx/snippets/backend.conf
COPY nginx-security-headers.conf /etc/nginx/snippets/security-headers.conf
COPY nginx-judge.conf /etc/nginx/snippets/judge.conf

# PROXY_SECRET Dapat same sa Backend, ginagamit to para sa Rate-limit
ENV BACKEND_URL=https://api.gajec.org \
    NGINX_RESOLVER=127.0.0.11 \
    PROXY_SECRET="41c396ef4713da4c66e8c9cac62dd8bec13ae6d616c34c22be65d7c63800d357"

# Code runner for the Code With Us page. Any Judge0-compatible API works.
# The public instance is rate limited per IP, so for real traffic point JUDGE_URL at your own
# Judge0 (or a RapidAPI/hosted one) and set JUDGE_AUTH_TOKEN if it needs an X-Auth-Token.
ENV JUDGE_URL=https://ce.judge0.com \
    JUDGE_HOST=ce.judge0.com \
    JUDGE_AUTH_TOKEN=""

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

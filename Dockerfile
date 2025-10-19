# Serve static files with nginx
FROM nginx:1.27-alpine

ENV PORT=8080

# Use our nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Clear default content (safety)
RUN rm -rf /usr/share/nginx/html/*

# COPY **from public/** into nginx html root
COPY public/ /usr/share/nginx/html

# Optional healthcheck
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://localhost:8080/health || exit 1

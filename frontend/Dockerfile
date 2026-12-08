# node:20-alpine
FROM node:26-alpine@sha256:454d0b047f8c94058fee4e5c4c05c6ff84eb61989321c334cbb6f343f295a9eb AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# nginx:alpine
FROM nginx:alpine@sha256:df221db836e1754089190208cee7eeda94f233197056426eda74a43ab1abeac2
# libexpat 2.8.1-r0 -> 2.8.2-r0 (CVE-2026-56131/56407/56408); c-ares 1.34.6-r0 -> 1.34.8-r0 (CVE-2026-33630)
# curl/libcurl 8.19.0-r0 -> 8.20.0-r0 (CVE-2026-5773/6276)
# libssl3/libcrypto3 3.5.7-r0 -> 3.5.8-r0 (CVE-2026-14456, same openssl flaw patched in backend/Dockerfile)
# libuuid 2.42.1-r0 -> 2.42.3-r1 (CVE-2026-78408/78409/78410, -76642, -53612/53613/53614)
# pcre2 10.47-r1 -> 10.49-r0 (CVE-2026-86145/89157/89161/103111)
# tiff 4.7.1-r0 -> 4.7.2-r0 (CVE-2026-4775)
# libx11 1.8.13-r0 -> 1.8.14-r0 (CVE-2026-88806)
# brotli-libs 1.2.0-r1 -> 1.2.1-r0 (CVE-2026-111497)
# musl/musl-utils 1.2.6-r2 -> 1.2.6-r3 (CVE-2026-107891); zlib 1.3.2-r0 -> 1.3.2-r1 (CVE-2026-85091)
# libxml2 2.13.9-r2 -> 2.13.9-r3 (CVE-2026-86144); libxslt 1.1.43-r3 -> 1.1.43-r4 (CVE-2026-125350/87636/9947)
# libxpm 3.5.19-r0 -> 3.5.20-r0 (CVE-2026-94287); nghttp2-libs 1.69.0-r0 -> 1.70.0-r0 (CVE-2026-58055)
# libpng 1.6.58-r1 -> 1.6.59-r0 (CVE-2026-46675)
# busybox/busybox-binsh/ssl_client 1.37.0-r31 -> 1.37.0-r32 (CVE-2026-140044)
RUN apk upgrade --no-cache libexpat c-ares curl libssl3 libcrypto3 libuuid pcre2 tiff libx11 brotli-libs musl musl-utils zlib libxml2 libxslt libxpm nghttp2-libs libpng busybox busybox-binsh ssl_client
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx-spa.conf /etc/nginx/conf.d/default.conf
EXPOSE 80

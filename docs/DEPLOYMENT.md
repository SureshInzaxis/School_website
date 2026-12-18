# Static Hosting Deployment Guide

## Build Configuration
- **Build Command**: `pnpm build`
- **Output Directory**: `out/`
- **Runtime Required**: None (100% static HTML, CSS, JS, and assets)

## 1. DigitalOcean App Platform (Static Site)
1. Connect your Git repository to DigitalOcean App Platform.
2. Set component type to **Static Site**.
3. **Build Command**: `pnpm build`
4. **Output Directory**: `out`
5. **Custom 404 Page**: Set `404.html` as the error document.
6. **Domain & HTTPS**: Add custom domain in App Settings; DigitalOcean provisions Let's Encrypt SSL automatically.

## 2. cPanel / Apache / Nginx
1. Run `pnpm build` locally.
2. Upload the entire contents of the `out/` directory to `public_html/` (cPanel) or `/var/www/html/`.
3. For Apache (`.htaccess`), configure custom 404 and caching:
   ```apache
   ErrorDocument 404 /404.html
   <IfModule mod_headers.c>
     Header set X-Content-Type-Options "nosniff"
     Header set X-Frame-Options "SAMEORIGIN"
     Header set Referrer-Policy "strict-origin-when-cross-origin"
   </IfModule>
   ```
4. For Nginx, set `error_page 404 /404.html;` and `try_files $uri $uri/ $uri.html =404;`.

## 3. Recommended Security Headers (CDN / Hosting Level)
- `Content-Security-Policy`: `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self'; frame-ancestors 'self';`
- `X-Frame-Options`: `SAMEORIGIN`
- `X-Content-Type-Options`: `nosniff`
- `Referrer-Policy`: `strict-origin-when-cross-origin`
- `Permissions-Policy`: `camera=(), microphone=(), geolocation=()`

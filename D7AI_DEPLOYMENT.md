# D7 AI | Hostinger VPS Deployment (isolated from ADS-AI)

This branch is a separate D7 corporate site based on the existing website. **Do not merge into the ADS-AI production `main` branch** until a deliberate migration strategy is approved. Use a dedicated webroot and virtual host. Existing `ads-ai.in` and product subdomains remain untouched.

## Suggested deployment paths
- New production: `/var/www/d7ai.in`
- New staging: `/var/www/dev.d7ai.in`
- Existing ADS-AI: `/var/www/ads-ai.in` (leave unchanged)
- New SMTP configuration: `/etc/d7ai/contact-smtp.php` (never store credentials in Git)

## Server prerequisites
Ubuntu 24.04; Apache with `mod_ssl`, `mod_rewrite`, PHP + mbstring; PHPMailer dependencies from `composer install --no-dev --prefer-dist --optimize-autoloader`; Certbot. Check enabled PHP integration and file ownership before proceeding.

## Setup
1. Point Hostinger DNS `@` and `www` A/AAAA records at the correct VPS IP. Avoid unwanted stale AAAA records. Confirm records have propagated.
2. On VPS, clone the repository **into a new webroot**, checking out branch `feature/d7ai-enterprise-light`, not `main`:
```bash
sudo mkdir -p /var/www/d7ai.in
sudo git clone --branch feature/d7ai-enterprise-light --single-branch https://github.com/jey-kathirvel/ads-ai-website.git /var/www/d7ai.in
cd /var/www/d7ai.in
composer install --no-dev --prefer-dist --optimize-autoloader
sudo chown -R www-data:www-data /var/www/d7ai.in
sudo find /var/www/d7ai.in -type d -exec chmod 755 {} +
sudo find /var/www/d7ai.in -type f -exec chmod 644 {} +
```
Run `git clone` without pre-creating a nonempty destination. The mkdir above is safe only if it remains empty. Prefer a deploy key/pinned release artifact and avoid giving the web server write access to the Git working tree for a hardened setup.
3. Create `/etc/apache2/sites-available/d7ai.in.conf`:
```apache
<VirtualHost *:80>
  ServerName d7ai.in
  ServerAlias www.d7ai.in
  DocumentRoot /var/www/d7ai.in

  <Directory /var/www/d7ai.in>
    Options -Indexes -MultiViews
    AllowOverride None
    Require all granted
    DirectoryIndex index.html
  </Directory>

  <FilesMatch "(?i)(\\.bak$|\\.backup|contact-backup|composer\\.(json|lock)$|^\\.git)">
    Require all denied
  </FilesMatch>

  ErrorLog ${APACHE_LOG_DIR}/d7ai-error.log
  CustomLog ${APACHE_LOG_DIR}/d7ai-access.log combined
</VirtualHost>
```
Also explicitly block `/.git`, `/vendor` as needed, backups, and unneeded files using Apache `<LocationMatch>` and `<Directory>` directives; the regex above is not a comprehensive production security policy. Better: deploy only approved public assets plus the PHP endpoint and its dependencies, keeping vendor/config outside the public document root.
4. `sudo a2ensite d7ai.in.conf && sudo apachectl configtest && sudo systemctl reload apache2`
5. Once DNS works: `sudo certbot --apache -d d7ai.in -d www.d7ai.in`; choose one canonical host and ensure 80→443 redirect.
6. Provision SMTP config outside webroot at `/etc/d7ai/contact-smtp.php` with host, username, password, port, encryption, from_email, from_name, to_email, to_name. Keep it root-owned and PHP-readable only. Ensure the sender domain has valid SPF/DKIM/DMARC. The D7 form intentionally will not send until configured.
7. Test `curl -I https://d7ai.in/` and `curl -I https://www.d7ai.in/`, links/assets, mobile navigation, contact form spam/rate controls, log warnings, DNS and TLS. Send one real test enquiry and verify inbox delivery.

## P0/P1 acceptance and rollback
- P0: homepage 200, no missing CSS/JS/fonts, all section anchors work, no credential exposure, SSL valid, ADS-AI unchanged.
- P0: contact form POST works with the D7 SMTP config and does not disclose error internals.
- P1: desktop/tablet/mobile layout at 1440, 1024, 768, 430, 390, 360 px; light palette, accessible focus, no horizontal scroll, CTA visibility.
- P1: canonical/OG tags, Lighthouse accessibility/performance, search console/robots check.
- Back up config/files before enabling. Roll back by disabling only the D7 Apache vhost and restoring its prior DNS records. Do not alter ADS-AI vhosts or redirect ADS-AI traffic without separate approval.

# ADS AI — Intelligent Business Software & AI Automation

Modern business website for **ADS AI**, focused on AI-powered software development, business automation, intelligent applications, and enterprise platforms.

## Core Expertise

- AI Project Development
- AI Automation
- AI Application Development
- ERP Software
- CRM Software
- Hotel Booking Platforms
- Sprint Planning Software
- Business Process Automation
- API Integrations
- Custom Enterprise Applications

## Project Overview

ADS AI builds modern digital platforms combining artificial intelligence, business automation, enterprise software, cloud applications, data-driven workflows, API integrations, and modern user experiences.

## Website Architecture

Development environment:

`/var/www/dev.ads-ai.in`

Production environment:

`/var/www/ads-ai.in`

Public environments:

- Development: `dev.ads-ai.in`
- Production: `ads-ai.in`
- WWW: `www.ads-ai.in`

## Development Workflow

All website changes must be made in development first:

`cd /var/www/dev.ads-ai.in`

Release workflow:

1. Make changes in DEV
2. Validate HTML, CSS and JavaScript
3. Test desktop and mobile layouts
4. Complete UI verification
5. Backup production
6. Deploy DEV to PROD
7. Verify file hashes
8. Run live HTTPS health checks

Do not directly edit production files unless performing an explicitly approved emergency fix.

## Project Structure

- `index.html` — Main website
- `README.md` — Project documentation
- `.gitignore` — Git exclusions
- `assets/css/style.css` — Main stylesheet
- `assets/js/app.js` — Main JavaScript

## Technology Stack

- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- Font Awesome
- Apache HTTP Server
- Let's Encrypt SSL
- Certbot

## Validation

Validate JavaScript:

`node --check assets/js/app.js`

Validate Apache:

`apachectl configtest`

Expected result:

`Syntax OK`

## Responsive Testing

Verify the website on:

- Desktop
- Laptop
- Tablet
- Android mobile
- iPhone
- Small mobile screens

Recommended viewport widths:

- 1440px
- 1366px
- 1024px
- 768px
- 430px
- 390px
- 375px
- 360px

Verify:

- No horizontal overflow
- Navigation works correctly
- Hero content is visible
- Buttons fit correctly
- Cards stack correctly
- Forms remain usable
- Text remains readable
- Footer layout is responsive

## Production Deployment

Development directory:

`/var/www/dev.ads-ai.in`

Production directory:

`/var/www/ads-ai.in`

Production deployment must happen only after UI verification.

Recommended process:

1. Validate development build
2. Verify responsive UI
3. Backup production
4. Sync development to production
5. Restore correct ownership
6. Validate production JavaScript
7. Validate Apache configuration
8. Verify HTTPS
9. Compare hashes
10. Perform live health check

## File Ownership

Expected ownership:

`www-data:www-data`

Recommended directory permissions:

`755`

Recommended file permissions:

`644`

## Apache Environments

Development:

`dev.ads-ai.in`

Production:

- `ads-ai.in`
- `www.ads-ai.in`

Production document root:

`/var/www/ads-ai.in`

Development document root:

`/var/www/dev.ads-ai.in`

## HTTPS

HTTPS is managed using Apache, Certbot, and Let's Encrypt.

Production certificate covers:

- `ads-ai.in`
- `www.ads-ai.in`

Development certificate covers:

- `dev.ads-ai.in`

## Git Workflow

Recommended branches:

- `main` — production-ready releases
- `develop` — active development
- `feature/*` — isolated feature development

## Security Guidelines

Never commit:

- `.env` files
- Private keys
- SSL certificates
- API keys
- Passwords
- Access tokens
- Server backups
- Database dumps
- Production secrets

Sensitive files must remain excluded through `.gitignore`.

## Backup Policy

Before every production deployment:

1. Backup first
2. Deploy second
3. Verify third

Recommended backup location:

`/root/backups/`

## Release Checklist

- [ ] Development changes complete
- [ ] JavaScript syntax valid
- [ ] CSS braces balanced
- [ ] Desktop UI verified
- [ ] Tablet UI verified
- [ ] Mobile UI verified
- [ ] Navigation verified
- [ ] Forms verified
- [ ] No horizontal overflow
- [ ] Production backup created
- [ ] DEV-to-PROD sync completed
- [ ] Core file hashes verified
- [ ] Apache configuration valid
- [ ] HTTPS apex verified
- [ ] HTTPS WWW verified
- [ ] Live website health check passed

## ADS AI Product Expertise

### AI Applications

Intelligent applications powered by modern AI workflows.

### AI Automation

Automation systems designed to reduce repetitive business operations.

### ERP Platforms

Enterprise systems for billing, inventory, operations, booking, reporting, and workflow management.

### CRM Platforms

Customer relationship systems for lead management, sales pipelines, customer tracking, business development, and workflow automation.

### Hotel Booking Platforms

Hospitality solutions supporting reservations, room inventory, guest management, booking workflows, and operational dashboards.

### Sprint Planning Platforms

Agile execution systems supporting sprint planning, story tracking, team execution, progress visibility, and delivery analytics.

### Custom AI Apps

Purpose-built applications combining AI, APIs, automation, business workflows, and modern interfaces.

## Deployment Principle

**DEVELOP IN DEV → VERIFY IN DEV → BACKUP PROD → DEPLOY TO PROD → VERIFY LIVE**

## License

This project is proprietary software.

All rights reserved by ADS AI.

Unauthorized copying, redistribution, modification, publication, or commercial use is prohibited unless explicitly authorized.

## Maintained By

**ADS AI**

AI Development • AI Automation • ERP • CRM • Hotel Booking • Sprint Planning • Custom AI Applications

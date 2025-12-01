# TRHS-NEW Deployment

This repository powers the NEW B LIVE DROPLET using Node + Express + PM2 + NGINX.

## Key Features
- Static assets served from /public
- API routes under /api
- Auto-deploy from GitHub push events
- Agent-generated components and overlays

## Deployment Flow
Commit to `main` → GitHub Webhook → Droplet auto-pull → PM2 restart → Live update.

# Addion Business Solutions - Backend Lead & Webhook Service

Decoupled Node.js and Express microservice for lead ingestion, CRM synchronization, and n8n webhook automation.

## Architecture
- Completely isolated from `/frontend` so the frontend deploys standalone on Vercel without backend dependencies.
- Receives lead payloads from custom forms or landing pages.
- Automatically dispatches structured lead events to configured n8n automation pipelines via `N8N_WEBHOOK_URL`.

## Endpoints
- `GET /health` - System health check.
- `POST /api/leads` - Ingests lead submissions and relays them to n8n webhook.
- `POST /api/webhooks/whatsapp` - Inbound webhook listener for WhatsApp message events and status callbacks.

## Development Setup
```bash
cd backend
npm install
npm start
```

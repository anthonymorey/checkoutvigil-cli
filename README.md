# CheckoutVigil CLI & GitHub Action (`https://checkoutvigil.com`)

Zero-dependency CLI & CI/CD helper for CheckoutVigil — hourly Shopify & e-commerce checkout, Add-to-Cart, and Meta/GA4 pixel monitoring.

- **Website & Live App:** https://checkoutvigil.com
- **OpenAPI 3.1 Spec:** https://checkoutvigil.com/openapi.json
- **Health Endpoint:** https://checkoutvigil.com/healthz

## Quick Start (Zero Dependencies, Node >= 20)

```bash
git clone https://github.com/anthonymorey/checkoutvigil-cli.git
cd checkoutvigil-cli
node index.mjs --help
node index.mjs health
```

## Available Commands

| Command | Endpoint | Description |
| --- | --- | --- |
| `health` | `GET /healthz` | Check live CheckoutVigil API health |
| `sandbox` | `POST /v1/auth/sandbox` | Provision an instant trial workspace & Bearer key |
| `monitors` | `GET /v1/vigil/monitors` | List active 24/7 hourly store watchdogs |
| `scan` | `POST /v1/vigil/scan` | Trigger an instant storefront checkout & pixel scan (pass --url https://store.com) |

## Run in CI/CD After Theme Deploys

Trigger a 60-second storefront checkout & pixel verification scan after every theme push:

```bash
CHECKOUTVIGIL_API_KEY=cv_live_... node index.mjs scan --url https://yourstore.com
```

## Authentication

Set `CHECKOUTVIGIL_API_KEY` in your environment using the Bearer workspace key from **https://checkoutvigil.com** (or mint a trial sandbox key with `node index.mjs sandbox`).

## License

MIT

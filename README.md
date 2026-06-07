# OnPrem Services Catalog Site

A component-based Next.js static site for a Canadian hybrid infrastructure and network services business.

## What is included

- Data-driven service catalog in `data/catalog.js`
- Interactive category filtering
- Expandable buyer-benefit cards
- Discounted bundle comparison with individual total, bundle price, savings, and discount rate
- Southern Ontario/GTA service region section
- Interactive quote request builder using persistent catalog prices
- Static export-ready Next.js config

## Run locally

Install dependencies, then start the dev server:

```bash
yarn install
yarn dev
```

If the default system Node is broken, use a working Node in your `PATH` before running Yarn.

## Customize

- Update service names, pricing, deliverables, and bundles in `data/catalog.js`.
- Update contact details in `components/ContactPanel.jsx`.
- Update metadata in `app/layout.jsx`.
- Update the visual theme in `app/globals.css`.

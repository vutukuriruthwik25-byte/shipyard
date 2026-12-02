# ShipYard

A polished product-catalog storefront built with Next.js and TypeScript.

Live site: https://vutukuriruthwik25-byte.github.io/shipyard/

Lighthouse Performance: 100 (mobile, PageSpeed Insights, December 1, 2026)

Report: https://pagespeed.web.dev/analysis/https-vutukuriruthwik25-byte-github-io-shipyard/oopvmg3j4axe6ph0djc8kd?form_factor=mobile

The mobile audit was run against the deployed production site, not the development server.

## What it includes

- Typed product data with eight products.
- A responsive catalog grid and reusable `ProductCard`.
- Dynamic `/products/[id]` pages with `generateStaticParams` and `notFound()`.
- Optimized local images through `next/image`.
- Self-hosted fonts through `next/font`.
- Lazy-loaded product reviews with `next/dynamic`.
- Per-page metadata and Open Graph-ready site defaults.
- Loading, error, and not-found states.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

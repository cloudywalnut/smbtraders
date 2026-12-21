# SMB Traders: website

Marketing and quotation site for **SMB Traders**, a general order supplier in Karachi since 2007 (smbtraders.com.pk).
Visitors can browse the supply catalogue, read about how general order supply works, and send an itemised
request for quotation (RFQ). The RFQ can include RAL colour and finish specs for paint orders.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack, Cache Components)
- React 19, TypeScript
- Tailwind CSS v4 (tokens and utilities live in `src/app/globals.css`)
- Fonts from `next/font/google`: Big Shoulders (display), Archivo (body), IBM Plex Mono (labels)

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (all pages are prerendered)
npm run start   # serve the production build
npm run lint
```

Node 20.9 or newer is required.

## Project structure

```
src/
  app/                      Routes (App Router)
    api/quote/route.ts      POST endpoint for RFQ submissions
    catalogue/[category]/   One static page per supply division
    blog/[slug]/            Journal posts
    quote/                  RFQ builder
    sitemap.ts, robots.ts
  components/
    layout/                 Header, footer
    home/                   Sections used only on the home page
    sections/               Page-level sections shared across routes (page hero, CTA band, client wall)
    catalogue/              Catalogue browser, division card, add-to-quote button
    quote/                  RFQ builder and its form sections
    ui/                     Small primitives (eyebrow, marquee, division glyphs)
  lib/
    site.ts                 Company details, navigation, client list
    catalogue.ts            Divisions and catalogue lines (single source of truth)
    paint.ts                RAL swatches, finishes, substrates
    posts.ts                Journal content
    rfq/                    RFQ types, client-side basket store, server-side validation
public/
  brand/                    Logo
  clients/                  Client logos
  images/                   Photography
```

## Editing content

- **Catalogue**: edit `src/lib/catalogue.ts`. Each division has a two-letter code, an accent colour and a list
  of items with a unique SKU. Division pages, the catalogue search, the sitemap and the footer all read from
  this file. Set `colourMatched: true` on a division to show the RAL colour picker on its page.
- **Company details** (phone, WhatsApp, email, address): `src/lib/site.ts`.
- **Journal posts**: `src/lib/posts.ts`.
- **Paint colours**: `src/lib/paint.ts`.

The site shows the product range only. Prices, margins and supplier names are not published.

## RFQ flow

1. Visitors add catalogue lines to a basket. The basket is kept in `localStorage` (`src/lib/rfq/use-rfq.ts`),
   so it lasts across page loads without a server session.
2. On `/quote` they add custom lines, an optional paint spec, notes and their contact details.
3. The form posts JSON to `/api/quote`. The server validates and trims the request
   (`src/lib/rfq/request.ts`), then returns a reference number and a plain-text summary.
   The visitor can forward the summary on WhatsApp.

**Not wired yet:** the API route only logs the request on the server. Before launch, connect it to email
(for example Resend or SMTP) or a CRM. The `TODO` in `src/app/api/quote/route.ts` marks where.

## Deployment

The project deploys to Vercel or any Node host with no extra setup. Update `site.url` in `src/lib/site.ts`
if the production domain changes, because the sitemap and metadata use it.

## Credits

The hero photo is by KC Shum on [Unsplash](https://unsplash.com/photos/tE6zayejDNY).

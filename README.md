# Ouronova landing page

Next.js landing page for ouronova.in. Every buy button opens the Amazon listing.

- `pnpm dev`: local development
- `pnpm build` then `pnpm start`: production

Copy, contact details and the Amazon link live in `src/lib/site.ts`.
Set `NEXT_PUBLIC_META_PIXEL_ID` (see `.env.example`) to track visits and Amazon clicks in Meta Pixel.
Old Shopify URLs are redirected in `next.config.ts`.

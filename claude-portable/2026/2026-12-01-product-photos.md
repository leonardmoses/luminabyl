# Product photos and catalog

- **Date started:** 2026-12-01
- **Last updated:** 2026-12-01
- **Machine:** Xavier
- **File:** claude-portable/2026/2026-12-01-product-photos.md

## Summary
User attached 14 product photos to display for sale and asked whether a whole folder can be uploaded (yes: give the folder path). Added them to the homepage as 11 products. Committed and pushed to `main` on 2026-12-01.

## Status
- [x] 12 new photos in `public/products/` (1500px wide, metadata stripped). The pumpkin and sage photos were already on the site.
- [x] `src/lib/products.js`: 11 products, 3 categories, `images` array replaces `image`.
- [x] New `ProductGallery.js` (thumbnails for multi-photo products); shop section grouped by category.
- [x] Lint and build pass; viewed at 1280px and 500px. Thumbnail clicking not tested in a browser.
- [x] Committed and pushed to `main` (Vercel auto-deploys).

## Decisions
- Soap names and ingredients come from the labels. Names marked PLACEHOLDER in `products.js` are Claude's.
- "Lillies" kept as on the label; the label's "Charcole" is corrected to "Charcoal" on the site.

## Next steps
1. Get prices and the answers below.
2. Cart + checkout (see 2026-11-04 file).

## Open questions
- Name for the last placeholder product (Sage & Gold candle).
- Is photo 13 (no label) really Winter Orange Spice? Matched by look.
- Are there more photos in the folder?
- Label spellings "Lillies" and "Charcole": intended?

## Log
- 2026-12-01: Added photos, catalog and gallery.
- 2026-12-01: Checked photo weights: fine for web (143–272 KB source; 19–77 KB WebP at 640–1080px). Logo PNG is heavy (406 KB); leave until replaced.
- 2026-12-01: User named two products: Daisy Box → Soap Party Favors, Autumn Leaves & Pumpkins → Pumpkin Wax Melts. Slugs and files renamed to match.
- 2026-12-01: User renamed Pumpkin Cream → Pumpkin Spice Latte (slug, photo file and homepage hero updated too).
- 2026-12-01: User renamed Blush & Gold Leaf → Christmas Holly (slug and photo file too).
- 2026-12-01: User renamed Holly & Poinsettia → Winter Holly Wax Melts (slug and photo file too), which confirms it is wax melts.
- 2026-12-01: User approved: Soap Party Favors moved to Soaps; "More handmade pieces" section renamed "Wax Melts".
- 2026-12-01: User reversed that: Soap Party Favors is back in "More handmade pieces" with both wax melts (section title restored). Keep it this way; do not re-propose.
- 2026-12-01: User asked to commit and push everything to main.

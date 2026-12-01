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
3. LATER: add back the "Join the glow" newsletter signup, working (email service with stored list + unsubscribe links, e.g. Mailchimp/Kit/Brevo). Old non-functional markup: `git show 3318d13:src/app/page.js`.

## Open questions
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
- 2026-12-01: Owner: a Soap Party Favors order comes with 3 soaps; added to its description.
- 2026-12-01: Owner: the whole box is not shipped, so removed box wording from Soap Party Favors (tagline now "Set of 3 soaps"). Owner added most prices in products.js; missing: Pumpkin Spice Latte, Sage & Gold, Winter Holly Wax Melts. Asked whether the $2 price is per soap or per set of 3.
- 2026-12-01: User renamed Sage & Gold → Sacred Treasure (slug and photo file too). All product names are now the owner's.
- 2026-12-01: Added 2 gift-box photos to Sacred Treasure (3 total; the first photo sent was unchanged). Tagline and description now use its label: Frankincense & Myrrh, 100% natural soy, 189 g / 6.6 oz, Matt 2:11. Owner priced it $15 and Pumpkin Spice Latte $15. User asked where originals are: temp folder on Xavier only; offered a git-ignored originals/ folder, unanswered.
- 2026-12-01: "Join the glow" form did nothing (placeholder). At the user's request replaced it with a "Contact us" section linking to customer.care.luminabyl@gmail.com.
- 2026-12-01: Footer "Contact us" now links to #contact. Footer "Seasonal", "Shipping & returns", "Candle care" are still plain text with no pages.
- 2026-12-01: Committed and pushed all of the above to main.
- 2026-12-01: Owner wants a "how many left" count per product. Added `stock` to products.js (null = hidden, 0 = "Sold out"), shown under the price. Winter Orange Spice = 6; other counts needed from the owner. Updated by hand. This changes the Nov "made to order, no stock tracking" decision: checkout needs a shared count (a database, e.g. Supabase) to decrement on sales; products.js alone can't.
- 2026-12-01: DECISION: at 0 left a product still takes orders, but has to be made first. Label at 0 is now "Made to order" (replaces "Sold out"). Checkout must NOT block at 0; it should tell the buyer about the wait, including when the quantity exceeds stock. Wait time per product unknown (needs cold/hot process per soap).
- 2026-12-01: Owner: candles need 10 days to make, soaps 8 weeks. Added as a note under the shop heading. Use these in the checkout wait message. Open: the custom-orders curing cards (owner copy, unchanged) say cold 4–6 wk, hot 2–4 wk, candles 7–10 days; wax melt time unknown.
- 2026-12-01: Owner confirmed the soap time (8 weeks) includes curing; added "including curing time" to the note. Still unconfirmed: whether 8 weeks covers melt-and-pour and Soap Party Favors; wax melt time.
- 2026-12-01: Owner no longer makes hot-process soaps: removed that curing card (2 remain, centered). Added "New batches can be made upon request" under the shop heading.
- 2026-12-01: Verified the disclaimer matches the owner text word for word. Committed and pushed stock counts, making times, "New batches" line and hot-process removal to main.
- 2026-12-01: Owner: Winter Holly Wax Melts, 12 pieces, $8. Took "12 pieces" as what one order contains (not stock). All products now priced.
- 2026-12-01: Owner: Pumpkin Wax Melts also come with 12 pieces; added to description (confirms 12 = contents of an order for both).
- 2026-12-01: Soap Party Favors: organza bag photo is now primary (soap-party-favors-1, cropped to 4:5), box is second (-2). User said they "renamed/reordered" the party favors; no rename found in the repo, so taken as their own files.
- 2026-12-01: Committed and pushed wax melt details and Soap Party Favors photos to main.
- 2026-12-01: Added Frosted Holly soap ($5 each bar, owner description verbatim, melt-and-pour; photo cropped from landscape to 4:5). New optional priceUnit field. Open: the 8-week note conflicts with melt-and-pour; stock count needed.
- 2026-12-01: Owner: leave the other site wording as is; only disclose on Frosted Holly that it is not 100% natural and is ready right away. Added to its description.
- 2026-12-01: DECISION: owner removed Frosted Holly entirely before it was ever pushed, because a not-100%-natural soap conflicts with the brand mission. Do not re-add. Product entry, web photo and priceUnit field removed; the owner original is untouched. Open: custom-orders text still offers melt-and-pour soaps; are Soap Party Favors melt-and-pour?
- 2026-12-01: Added a "Sneak peek: Coming in January" section (SneakPeek.js, after the shop) with 2 photos and a line that more soaps are coming for Valentines Day and spring. Update or remove once the January soaps go on sale.
- 2026-12-01: Owner: all candles are 10 oz jars (all 3 taglines say so; Sacred Treasure label prints 189 g / 6.6 oz, likely the wax weight, flagged). Added "Coming soon" to the top menu. Seller always provides product names: do not ask (added to CLAUDE.md).
- 2026-12-01: User objected to wording Claude added on its own. Removed all 3 candle descriptions; their small text is just "10 oz jar". Rule added to CLAUDE.md. Soaps and other pieces unchanged (their Claude-written text was listed to the user).
- 2026-12-01: Committed and pushed the sneak peek section, Coming soon menu item and candle text changes to main.

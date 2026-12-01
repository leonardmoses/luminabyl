# Shopping cart and checkout

- **Date started:** 2026-11-04
- **Last updated:** 2026-12-01
- **Machine:** Xavier
- **File:** claude-portable/2026/2026-11-04-cart-and-checkout.md

## Summary
User wants a shopping cart (add to cart → checkout → enter payment info). This session started by listing what's needed from the user before building. Nothing built yet.

## Status
- [x] Gave the user the list of accounts, keys and decisions needed
- [ ] Waiting on answers (see Open questions)

## Decisions
- **Stripe** is the payment provider.
- **Embedded checkout** (Stripe Embedded Checkout, `ui_mode: embedded`, on our own `/checkout` page). User wants no redirect or popup because unfamiliar shoppers may think a separate payment window is a scam. Embedded Checkout still handles shipping address, shipping rates, tax and Apple/Google Pay inside the iframe.
- **Currency: USD.** Payouts to a Capital One (US) bank account.
- **Products: physical** (handmade candles and soaps).
- **No shipping for now.** Orders are handed to customers in person at a booth or market. The site handles marketing plus the online sale and payment. Shipping will be added later and will be **US only**, so build checkout so shipping can be switched on later (Stripe Checkout `shipping_address_collection` + `shipping_options`) without a rewrite.
- **Sales happen both ways:** pre-orders bought online at home, and buyers paying on their own phones at the booth (for example via a QR code). So checkout must be fast and mobile-first.
- **Pickup is arranged by the owner contacting the buyer** after the order. No event or location picker at checkout.
- **Collect name, email and phone (required)** at checkout, using Stripe `phone_number_collection`. Orders need an admin view, or at least Stripe dashboard + email notifications, so the owner can contact buyers.
- **No variants.** Sizes are listed in the product description text only (user's call, for now).
- **Made to order:** no stock tracking and no "sold out" state.
- **Sales tax: Maryland 6%, included now.** Recommended a fixed Stripe Tax Rate (6%, exclusive) instead of Stripe Tax: all sales are in-person in MD, and a fixed rate has no per-transaction fee. Switch to Stripe Tax when multi-state shipping starts.
- **No customer accounts yet.** The "Sign in" placeholder was removed from `Header.js`. Accounts are undecided; all checkout is guest checkout.
- Card data is entered only inside Stripe's iframe and never touches our server, which keeps PCI scope minimal.
- Recommended cart stored in the browser (localStorage) for guests, with prices always re-read from Supabase on the server at checkout (never trust client prices).

## Next steps
1. User: confirm approach, supply prices and answer the open questions.
2. Build (no Supabase): cart (localStorage), `/checkout` with Stripe Embedded Checkout, confirmation page. Server looks prices up by slug. Check current Stripe docs for the `ui_mode` value.
3. Test with Stripe test cards; confirm Vercel env vars; before launch activate Stripe, use live keys, register the domain for Apple/Google Pay.

## Open questions
- Proposed 2026-12-01 (replaces Stripe Products suggestion): keep `src/lib/products.js` as the catalog and send name/price to Stripe at checkout. Supabase not needed. Awaiting user OK.
- Are all sales handed over in Maryland? This was assumed by Claude, not stated by the user; the fixed 6% depends on it.

## Log
- 2026-11-04 — Read prior session; listed requirements for cart + checkout for the user.
- 2026-11-04 — Committed and pushed session memory updates to `main` (no code changes yet).
- 2026-11-05 — User created a Stripe account (Stripe chosen). Created a git-ignored `.env.local` on Xavier with empty Stripe/Supabase slots for the user to fill in. Gave the user the list of Stripe dashboard settings to check: Sandbox API keys, business/public details, statement descriptor, branding, payment methods, tax.
- 2026-11-05 — User added Stripe test keys to `.env.local` on Xavier (verified prefixes `pk_test_` / `sk_test_` only, not values) and is adding them to Vercel env vars. Vercel warned about the `NEXT_PUBLIC_` prefix. That's expected for the publishable key only; `STRIPE_SECRET_KEY` must never get the prefix. Test keys go in all Vercel environments for now and get swapped for live keys at launch.
- 2026-11-05 — User chose embedded checkout, USD, physical products (candles and soaps). Asked about shipping, variants, stock and Supabase.
- 2026-11-05 — User: no shipping yet, in-person handoff at booth or market; future shipping will be US only. Asked about the pickup flow.
- 2026-11-05 — User: sales happen both online pre-order and at the booth; owner contacts buyers to arrange pickup; collect phone number too.
- 2026-11-05 — User: no variants (sizes go in the description), made to order, MD sales tax now, no accounts (removed Sign in from header). User asked what Supabase is needed for. Explained it's not strictly needed yet and suggested using Stripe Products as the catalog.
- 2026-12-01 — User returned and asked for a recap. Checked repo: no payment code exists; Stripe test keys are set locally. Corrected: Stripe receipt emails don't carry free-form pickup wording (put it on our confirmation page).
- 2026-12-01 — User deferred the cart to next time. Added an order-by-email notice under the shop heading in `page.js` (remove at launch). Prices and names are now done. Stock rules changed since: see 2026-12-01-product-photos.md (stock counts; at 0 = made to order, never block). A shared live stock count needs a database, so "no Supabase" only holds if stock stays manual.
- 2026-12-01 — At the user's request: hid the header "Cart (0)" and replaced "Add to cart" with an "Order" mailto link (subject prefilled with the product name). Restore both when the cart is built.
- 2026-12-01 — User reviewed and approved; committed and pushed the order notice, Order buttons and hidden cart to main.
- 2026-12-01 — User reported the footer "Contact us" link as dead. Markup and #contact target were valid; likely cause (not reproduced, browser unavailable): the section sits right above the footer, so the jump barely scrolls. Changed the link to mailto, same as the Order buttons.

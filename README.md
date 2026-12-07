# Mike's Automotive Detailing — website

Marketing site for **Mike's Automotive Detailing** (Leonardtown, MD). Built with Next.js 16 (App Router), TypeScript, Tailwind CSS 4, Framer Motion and Lenis. Hosted on Vercel; every push to the connected branch deploys automatically.

```
content/site.ts      ← ALL words, prices, promos, hours, reviews, FAQ, gallery captions (edit this)
content/images.generated.ts  ← image sizes + blur placeholders (auto-generated, don't edit)
app/                 ← pages (one folder per URL) + /api/quote
components/          ← UI sections, effects (hex lights, water beading, Lights On, equalizer)
lib/                 ← time logic (open now / promos), SEO + schema helpers
scripts/process-images.mjs  ← photo pipeline (crop, grade, plate blur, AVIF/WebP)
tests/time.test.mts  ← tests for "Open now" and promo expiry
```

## How to edit content (no coding needed)

Open **`content/site.ts`** on GitHub, click the pencil, change the text, and commit. Vercel rebuilds in about a minute.

| To change… | Look for |
|---|---|
| Phone, email, address, socials | `business` |
| Online booking link | `BOOKING_URL` at the top (leave `""` and "Book Online" opens the quote form) |
| Hours | `hours` (used for Open now/Closed) **and** `hoursDisplay` (the text people see) |
| Prices | `prices` (full detail, ceramic "from" price, tint removal) |
| Specials / promos | `promos` — each has `startsAt` / `endsAt`. They show automatically inside those dates and hide themselves after. |
| Google / Facebook rating numbers | `ratings` |
| Review links (incl. "Leave a review" button) | `links.googleReviews`, `links.facebookReviews`, `links.googleWriteReview` |
| Videos (captions, which page shows which clip) | `videos`, `galleryVideos`, a promo's `video`, a service's `proof.video` |
| Refer-a-friend rewards | `referral` |
| Gift cards (Square / Venmo / PayPal links, amounts) | `giftCards` |
| Hoodie preorders (price, sizes, $15 shipping, 6% MD tax, PayPal link, open/closed) | `apparel` |
| Reviews | `reviews` — real quotes only; trim with "…", never change words |
| Gallery captions | `gallery` |
| FAQ | `faqs` (home) and each service's `faqs` |
| Mobile/on-site service answer | `business.offersMobileService` (`true`, `false` or `null`) |
| Footer credit | `business.websiteCredit.show` → `false` to remove |

**Testing a promo date:** add `?previewDate=2026-12-01` to any URL to see the site as it would look on that day (promo banner/cards and the Open now badge use it).

## Environment variables (Vercel → Project → Settings → Environment Variables)

| Name | Required | What it does |
|---|---|---|
| `RESEND_API_KEY` | For email quotes | API key from resend.com. **Without it, the quote form still works**: it shows a one-tap "text my quote to Mike" fallback with everything pre-filled. |
| `QUOTE_TO_EMAIL` | Optional | Where quotes go. Defaults to `mike_tippett4815@icloud.com`. |
| `PREORDER_WEBHOOK_URL` | For emailed hoodie preorders | n8n webhook (workflow "Mike's Detailing — Hoodie Preorder Email") that emails each preorder to Mike from Gmail. Keep it secret — this repo is public. Without it, the preorder form falls back to a pre-filled text. A preorder with the last name `Test Order` emails the site builder instead of Mike. |
| `QUOTE_FROM_EMAIL` | Recommended | Verified sender, e.g. `Mike's Website <quotes@yourdomain.com>`. Until a domain is verified in Resend, the default `onboarding@resend.dev` sender can only deliver to the Resend account owner's own email. |
| `NEXT_PUBLIC_SITE_URL` | Once a domain is live | e.g. `https://mikesautomotivedetailing.com` — used for canonical URLs, sitemap, and schema. |

Analytics: enable **Web Analytics** in the Vercel project (Analytics tab). The site tracks clicks on Call, Text, Email, Directions, Quote buttons, quote submits, socials and promo banners (`data-track` attributes).

## Developing

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build && npm run lint && npm run typecheck && npm test
```

### Photos

Original phone photos live in `.raw-photos/` (git-ignored — they contain unblurred license plates and flyer text, so they are never committed or served). To re-process after changing a crop/blur box in `scripts/process-images.mjs`:

```bash
npm run images
```

What the pipeline does: honours EXIF rotation, pixelates + blurs every readable plate **before** anything else, straightens the shop photo, crops out baked-in watermarks/flyer text, applies one consistent "night in the bay" grade (lifted blacks, cooler shadows, richer reds), and writes AVIF + WebP at 480/768/1200/1600 (never upscaled past the original), plus a tiny blur placeholder. The logo gets its white background knocked out into a transparent PNG and favicons.

How each Drive photo is used:

| # | Photo | Used as |
|---|---|---|
| 01 | Logo | Nav, footer, favicon/app icons, schema logo (transparent PNG) |
| 02 | Mike + C8 flyer | Text-free crops: `mike-polisher-c8` (About / Paint Correction / process step 4), `c8-mike-wide` (spare) |
| 03 | GMC AT4X | Ceramic page hero, gallery, process step 6, fleet page (plate blurred) |
| 04 | Jeep Gladiator | Gallery, process step 2 (cropped, plate blurred) |
| 05 | Ford Explorer | Auto Detailing hero, gallery, process step 3 (plate blurred) |
| 06 | Z06 frunk/engine bay | Lighting hero, gallery |
| 07 | LowGlow flyer | Reference only — rebuilt natively as the Lighting section. Its thumbnails were AI-style renders with baked-in labels, so they were not used. |

**LowGlow example media (Lighting page → "See it lit").** Until Mike has his own ambient-lighting and starlight-headliner photos, the Lighting page shows 6 photos + 2 short silent clips from LowGlow's public product pages (lowglow.shop), credited on the page. They are deliberately **not** in the Gallery, which is only Mike's own work. The list of source URLs, crops and video trim points is `LOWGLOW_PHOTOS` / `LOWGLOW_VIDEOS` in `scripts/process-images.mjs`. The clips land in `public/videos/` and are listed in `videos` in `content/site.ts` (but not in `galleryVideos`); the page text is `lightingExamples` in the same file (set `show: false` to hide the section). Rebuild just that media (needs `ffmpeg`) with:

```bash
npm run images:lowglow
```
| 08 | Z06 foam | Process step 1, gallery (watermark cropped) |
| 09 | Monte Carlo gloss | Gallery, process step 5 (watermark cropped) |
| 10 | Mike pressure washing | About / Meet Mike, gallery (watermark cropped, background truck blurred) |
| 11 | Chevy Trax | Gallery (caption + watermark cropped, plate blurred) |
| 12 | Tacoma | Small gallery tile, Tint page (plate + watermark cropped out) |
| 13 | Shop hex lights | Home hero card, Visit the Shop, Audio page, gallery (straightened 11°) |
| 14 | Grand opening flyer | Reference only — rebuilt as the native Specials component |
| 15 | T.N. Bowes HVAC van (Nov 2026) | Fleet hero, gallery (plate blurred) |
| 16 | C8 underglow in the bay (Nov 2026) | Lighting hero + home Lighting card, gallery (replaces the drawn underglow illustration) |
| 17, 18, 21 | Red C6 Corvette (Nov 2026) | Gallery: front in the bay (plate blurred), flag reflection, interior. 19 (second front shot) and 20 (open hatch) not used. |
| 22, 23 | '71 Chevelle SS, ceramic coating (Nov 2026) | Gallery: front and rear (vanity plate blurred) |
| 24, 25 | Radio harness before / after (Nov 2026) | Audio page "We fix messes that other shops cause" section (`harnessFix` in `content/site.ts`; not colour-graded) |

The script keeps any photo whose original isn't on your machine exactly as it is, so you can add new photos without having every old original.

### Videos

Clips live in `public/videos/<slug>.mp4` (H.264, 720px wide, `+faststart`) with a poster frame at `public/videos/<slug>.webp`, and are listed in `videos` in `content/site.ts`. Silent clips loop muted while on screen; clips with sound show "Tap for sound". Crop out plates before publishing (the beading clip is cropped above the plate). Example encode:

```bash
ffmpeg -i IN.MOV -ss 0 -t 9 -vf "scale=720:-2,format=yuv420p" -c:v libx264 -crf 25 -preset slow -c:a aac -b:a 112k -movflags +faststart -map_metadata -1 public/videos/NAME.mp4
```

| Clip | Source | Where |
|---|---|---|
| `tnb-tint-a1` | IMG_8973, first 8.9 s ("My man Mike — A1… check out them tints, baby — woo!") | Fleet + Window Tint proof sections, gallery |
| `water-beading-sealant` | IMG_9087, silent, cropped above the plate | Fall Exterior Special card, gallery |

### Refer a friend & gift cards

- **`/refer`** — a customer types their name and gets a personal link (`/?ref=Name`) to text or share. When a friend opens it, the site remembers the name on their phone (90 days), shows a small "Name sent you" note, and pre-fills "Referred by" in the quote form, so the quote email/text says who sent them. No accounts or database needed.
- **`/gift-cards`** — pick an amount → pay online or "Text Mike to order". Buttons appear for whatever is filled in `giftCards`: a **Square eGift Card** link (recommended: free to set up, 2.5% load fee + card processing; the card is emailed/texted to the recipient and can be added to Apple Wallet), a **Venmo Business** username, or a **PayPal.me** username. With none filled in, the page still works through "Text Mike to order".

### Shop map

The map in "Visit the Shop" is a custom drawing, not a Google embed: `scripts/build-map.mjs` downloads the streets around the shop from OpenStreetMap (cached in the git-ignored `.osm/` folder) and writes `public/images/map/shop-map.svg` — dark ground, glowing roads, Point Lookout Rd (MD 5) lit up, the shop at the exact centre. The "Directions" button still opens Google Maps. To redraw it (e.g. after changing colours in the script):

```bash
npm run map
```

## What's on the site

- **Home:** hex-light power-on hero → certifications → live specials → 6 service cards → ceramic protection ladder with the water-beading demo → pinned 6-step process → recent work → reviews → Meet Mike → quote builder → Visit the Shop (live Open now/Closed in Eastern time, custom night map) → FAQ → "Because Detail Matters" CTA.
- **Service pages:** `/auto-detailing`, `/ceramic-coating`, `/paint-correction`, `/lighting`, `/car-audio`, `/window-tint`, `/fleet` — each with hero, signature feature, what's included, who it's for, pricing, proof + matching reviews, FAQ (with FAQ schema), and a quote form pre-selected for that service.
- `/gallery` (filter + lightbox + "On video" clips), `/reviews`, `/about`, `/contact`, `/refer` (refer a friend), `/gift-cards`, `/privacy`, and a 404 where the hex lights flicker out.
- **SEO:** `AutomotiveBusiness` JSON-LD on every page (address, geo, hours, area served, socials, credentials, offer catalog), `FAQPage` and `BreadcrumbList` schema, per-page titles/descriptions/canonicals, `sitemap.xml`, `robots.txt`, `llms.txt`, Open Graph image, favicons. `aggregateRating` is only output once the Google review count is filled in `ratings.google.reviewCount`.
- **Quote form:** 4 animated steps, up to 5 photos (compressed in the browser), honeypot + timing check + rate limit, emails via Resend, SMS fallback.

## Quality checks (Nov 10, 2026)

![Preview](docs/preview.jpg)

**Lighthouse, mobile, live site** (Performance / Accessibility / Best Practices / SEO). Performance varies a few points run to run; ranges show repeated runs.

| Page | Scores | LCP | CLS |
|---|---|---|---|
| `/` | 93–99 / 100 / 100 / 100 | 1.1 s | 0 |
| `/auto-detailing` | 96–99 / 100 / 100 / 100 | 0.9–1.1 s | 0 |
| `/ceramic-coating` | 98–100 / 100 / 100 / 100 | 1.1 s | 0 |
| `/paint-correction` | 98 / 100 / 100 / 100 | 1.1 s | 0 |
| `/lighting` | 100 / 100 / 100 / 100 | 1.1 s | 0 |
| `/car-audio` | 100 / 100 / 100 / 100 | 1.1 s | 0 |
| `/window-tint` | 100 / 100 / 100 / 100 | 1.1 s | 0 |
| `/fleet` | 100 / 100 / 100 / 100 | 1.1 s | 0 |
| `/gallery` | 93–95 / 100 / 100 / 100 | 2.5 s | 0 |
| `/reviews` | 99 / 100 / 100 / 100 | 0.9 s | 0 |
| `/about` | 96 / 100 / 100 / 100 | 2.7 s | 0 |
| `/contact` | 100 / 100 / 100 / 100 | 1.0 s | 0 |
| `/privacy` | 98 / 100 / 100 / 100 | 0.9 s | 0 |

Also verified: zero TypeScript/ESLint errors, no console errors, no horizontal overflow at 375/390/768/1024/1440/1920, 13 passing unit tests (Eastern-time open/closed incl. DST, promo windows), promo auto-hide with `?previewDate`, quote API guards (honeypot, validation, rate limit, not-configured → SMS fallback), and the full 4-step quote flow in a real browser.

## [CONFIRM] list for Mike

Updated Nov 11, 2026 after checking his Instagram, TikTok and Google listing (Facebook is login-walled). Everything is wired up — just update `content/site.ts` once Mike answers.

**Answered by Mike (Nov 11, 2026):** referral reward 10% off for both people · red C6 got a full interior & exterior detail · gift card payments via PayPal.me/MikesAutoCareService · hours Mon–Fri 8–8 with an 11–2 midday break, Sat 9–3 · Fall Special ends Nov 30 · Grand Opening ends Nov 21 · mobile service yes, with a travel fee, shop-only in the cold season.

**Still need Mike:**

1. **Gift cards** — PayPal is set up (`paypal.me/MikesAutoCareService`); just confirm the terms line in `giftCards.terms`.
2. **More photos/videos** — short clips of Mike working (originals straight from his phone, not screenshots).

**Optional (site is fine without):** is the C8 underglow car (also the car in the hex-light shop photo) the 2025 Z06? · tint film brand · IGL warranty terms beyond "4-year" · LowGlow discount code (he isn't in LowGlow's public installer locator yet) · official IGL/LowGlow badge images.

**Mike's Google Business Profile to-dos:** category "Car wash" → "Car detailing service"; website → `https://www.mikesautomotivedetailingmd.com`; show the shop address; hours → Mon–Fri 8–11 AM and 2–8 PM, Sat 9–3, Sun closed (Google allows two time ranges per day).

**Resolved:** booking link (none — his posts say DM or call/text, so "Book Online" opens the quote form) · ceramic "from" price ($1,500, per the Oct 24 flyer) · Google review links + count · domain (`www.mikesautomotivedetailingmd.com`) · audio brands incl. JL Audio · underglow photo.

**Hosting note:** Vercel's production branch is still `claude/affectionate-einstein-ivbncj`, so merging to `main` only makes a preview. Change it in Vercel → Project → Settings → Environments → Production → Branch Tracking to `main` (until then, promote the latest `main` deployment to production).

---

Website by Lee Enterprises Unlimited.

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  MIKE'S AUTOMOTIVE DETAILING — ALL WEBSITE CONTENT LIVES IN THIS ONE FILE.
 * ─────────────────────────────────────────────────────────────────────────────
 *  To change a price, promo, hours, review or FAQ: edit the text below, save,
 *  and push. Vercel rebuilds the site automatically.
 *
 *  Anything marked  // [CONFIRM]  is a fact we still need Mike to double-check.
 *  See README.md → "[CONFIRM] list for Mike".
 */

import type { PhotoSlug } from "./images.generated";

/** Online booking page, if Mike ever uses one. Leave "" and every "Book Online" button opens the quote form instead.
 *  (As of Nov 2026 his posts say "DM or Call/Text (301) 752-8505 to get scheduled" — no public booking link.) */
export const BOOKING_URL = "";

/* ───────────────────────────── Business basics ───────────────────────────── */

export const business = {
  name: "Mike's Automotive Detailing",
  legalName: "Mike's Automotive Detailing",
  owner: "Mike Tippett",
  ownerFirst: "Mike",
  tagline: "Because Detail Matters",
  established: 2020,
  positioning: "One Stop Automotive Detailing & Accessory Shop",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://www.mikesautomotivedetailingmd.com",
  phone: {
    display: "(301) 752-8505",
    e164: "+13017528505",
  },
  email: "mike_tippett4815@icloud.com",
  address: {
    street: "26005 Point Lookout Rd",
    city: "Leonardtown",
    region: "MD",
    regionName: "Maryland",
    postalCode: "20650",
    country: "US",
  },
  // From OpenStreetMap for 26005 Point Lookout Rd. Used for map + search engines.
  geo: { lat: 38.3039, lng: -76.6558 },
  timezone: "America/New_York",
  bookingUrl: BOOKING_URL,
  areaServed: ["Leonardtown", "St. Mary's County", "Calvert County", "Charles County", "Southern Maryland"],
  /** Mobile / on-site service now that the shop is open? Controls the "Do you travel?" FAQ answer.
   *  Mike (Nov 2026): both — mobile has a travel fee, and it's shop-only during the cold season. */
  offersMobileService: true as boolean | null,
  socials: {
    instagram: "https://www.instagram.com/mikesautomotivedetailing/",
    facebook: "https://www.facebook.com/Mikes.Auto.Detailing.Services",
    tiktok: "https://www.tiktok.com/@tbss_mike",
  },
  certifications: [
    { name: "IGL Coatings", role: "Dealer & Certified Installer" },
    { name: "LowGlow", role: "Certified Dealer & Installer" },
  ],
  stats: {
    detailsCompleted: "1,000+",
    fleetSince: 2022,
  },
  /** LowGlow kit shop. Swap for Mike's dealer link / code when he has one. */
  lowglowUrl: "https://lowglow.shop", // [CONFIRM] dealer link or discount code
  lowglowCode: "", // [CONFIRM]
  websiteCredit: {
    label: "Lee Enterprises Unlimited",
    url: "https://leeenterprisesunlimited.com",
    show: true,
  },
} as const;

export const SMS_PREFILL = "Hey Mike! I found you on your website and I'd like a quote. My vehicle is a ";

const GOOGLE_PROFILE_SEARCH = "https://www.google.com/search?q=Mikes+Automotive+Detailing+Leonardtown+MD";

export const links = {
  tel: `tel:${business.phone.e164}`,
  sms: `sms:${business.phone.e164}?&body=${encodeURIComponent(SMS_PREFILL)}`,
  email: `mailto:${business.email}?subject=${encodeURIComponent("Quote request from your website")}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    "Mike's Automotive Detailing, 26005 Point Lookout Rd, Leonardtown, MD 20650",
  )}`,
  /** His Google Business Profile (place ID 0xa03e8ce35b1c1b2b:0x7c84c48ae1534f5, CID 560782028649608437). */
  mapsListing: "https://www.google.com/maps?cid=560782028649608437",
  /** Opens his Google reviews panel (",1" = read reviews). */
  googleReviews: `${GOOGLE_PROFILE_SEARCH}#lrd=0xa03e8ce35b1c1b2b:0x7c84c48ae1534f5,1,,,,`,
  facebookReviews: "https://www.facebook.com/Mikes.Auto.Detailing.Services/reviews",
  /** Google "write a review" link (Google Business Profile → Ask for reviews → copy link, looks like g.page/r/…/review). Leave "" to hide the button. */
  googleWriteReview: `${GOOGLE_PROFILE_SEARCH}#lrd=0xa03e8ce35b1c1b2b:0x7c84c48ae1534f5,3,,,,`, // ",3" = opens "Write a review"
};

/* ──────────────────────────────── Hours ──────────────────────────────────── */
// day: 0 = Sunday … 6 = Saturday. 24-hour times, Eastern time.
// A day can have more than one entry — weekdays have a midday break (lunch + gym) from 11 to 2.
export const hours: { day: number; open: string; close: string }[] = [
  ...[1, 2, 3, 4, 5].flatMap((day) => [
    { day, open: "08:00", close: "11:00" },
    { day, open: "14:00", close: "20:00" },
  ]),
  { day: 6, open: "09:00", close: "15:00" },
];
export const hoursDisplay = [
  { label: "Mon – Fri", value: "8:00 AM – 8:00 PM" },
  { label: "Midday break", value: "11:00 AM – 2:00 PM" }, // Mon – Fri (shown right under the Mon – Fri row)
  { label: "Saturday", value: "9:00 AM – 3:00 PM" },
  { label: "Sunday", value: "Closed" },
];

/* ─────────────────────────── Ratings (update as they change) ─────────────── */
export const ratings = {
  google: { rating: 5.0, reviewCount: 8 as number | null }, // as of Nov 11, 2026 — update as reviews come in (enables star rating in search schema)
  facebook: { recommendPercent: 100, reviewCount: 18 },
};

/* ──────────────────────────────── Prices ─────────────────────────────────── */
export const prices = {
  fullDetail: 350, // Full Interior & Exterior Detail (regular, no polishing)
  ceramicFrom: 1500, // IGL ceramic packages "starting at" (Grand Opening flyer, Oct 24, 2026)
  tintRemovalPerWindow: 20,
};

/* ──────────────────────────────── Promos ─────────────────────────────────── */
// Promos show automatically between startsAt and endsAt (Eastern time) and hide themselves after.
export type Promo = {
  id: string;
  title: string;
  kicker: string;
  startsAt: string; // ISO date-time with offset
  endsAt: string;
  banner: string; // one-liner for the top banner
  items: { name: string; price: string; was?: string; note: string; href: string }[];
  terms: string;
  /** Optional clip shown next to the offer (see `videos` below). */
  video?: VideoSlug;
};

export const promos: Promo[] = [
  {
    id: "grand-opening-2026",
    title: "Grand Opening Specials",
    kicker: "New Leonardtown shop · 4 weeks only",
    startsAt: "2026-10-24T00:00:00-04:00", // announced Oct 24, 2026; doors opened Mon Oct 26
    endsAt: "2026-11-21T23:59:59-05:00", // confirmed by Mike (Nov 2026)
    banner: "Grand Opening Specials — Full Detail $279 · IGL Ceramic from $1,299",
    items: [
      { name: "Full Interior & Exterior Detail", price: "$279", was: "$350", note: "First 20 bookings. No polishing included.", href: "/auto-detailing" },
      { name: "IGL Ceramic Coating Packages", price: "from $1,299", was: "$1,500", note: "Save $201 · first 10 bookings.", href: "/ceramic-coating" },
      { name: "LowGlow Interior Ambient Lighting", price: "$100 off", note: "Qualifying installations.", href: "/lighting" },
      { name: "Starlight Headliner Install", price: "$150 off", note: "Qualifying installations.", href: "/lighting" },
    ],
    terms:
      "Valid for four weeks from the official grand-opening date. New bookings only. Full detail includes interior and exterior detailing; paint polishing is not included. $279 full-detail offer limited to the first 20 qualifying bookings. Ceramic coating offer limited to the first 10 qualifying bookings; $201 discount applies to the regular quoted package price. Ceramic coating packages start at $1,299 after discount for qualifying vehicles. Vehicle size, condition, preparation requirements, and service eligibility may affect final pricing. LowGlow and starlight headliner discounts apply to qualifying installations only. Offers cannot be combined. Booking deposits may be required; cancellation terms will be provided before payment.",
  },
  {
    id: "fall-exterior-2026",
    title: "Fall Exterior Special",
    kicker: "Beat the winter road salt",
    startsAt: "2026-11-07T00:00:00-05:00", // first posted Nov 7, 2026
    endsAt: "2026-11-30T23:59:59-05:00", // confirmed by Mike (Nov 2026)
    banner: "Fall Exterior Special — $100 wash + 3-month sealant + tire coating",
    items: [
      {
        name: "Fall Exterior Special",
        price: "$100",
        note: "Detailed exterior wash + 3-month paint & exterior sealant + tire coating. Get protected before the salt trucks roll.",
        href: "/auto-detailing",
      },
    ],
    terms: "New bookings only. Final price depends on vehicle size and condition. Can't be combined with other offers.",
    video: "water-beading-sealant",
  },
];

/* ──────────────────────────────── Services ───────────────────────────────── */

export type ServiceSlug =
  | "auto-detailing"
  | "ceramic-coating"
  | "paint-correction"
  | "lighting"
  | "car-audio"
  | "window-tint"
  | "fleet";

export type Service = {
  slug: ServiceSlug;
  name: string;
  short: string;
  card: string; // home-page card blurb
  accent: "red" | "igl" | "neon";
  photo: PhotoSlug;
  photoAlt: string;
  seo: { title: string; description: string; h1: string };
  eyebrow: string;
  intro: string;
  included: { title: string; body: string }[];
  forWho: string[];
  proof: { headline: string; body: string; reviewIds: string[]; video?: VideoSlug };
  pricing: { label: string; value: string; note?: string }[];
  faqs: { q: string; a: string }[];
  feature?: "water" | "process" | "lights" | "audio" | "tint";
};

export const services: Service[] = [
  {
    slug: "auto-detailing",
    name: "Auto Detailing",
    short: "Detailing",
    card: "Real interior & exterior detailing. Pet hair, carpets, engine bays, decon, tire coating — done right.",
    accent: "red",
    photo: "ford-explorer",
    photoAlt: "Grey Ford Explorer after a full exterior detail and paint sealant, parked on gravel in front of trees",
    seo: {
      title: "Auto Detailing in Leonardtown, MD | Interior & Exterior Detailing | Mike's Automotive Detailing",
      description:
        "REAL interior & exterior detailing in Leonardtown and Southern Maryland. Full detail $350, engine bays, paint decon, pet hair removal, fleet detailing. Call or text (301) 752-8505.",
      h1: "Auto Detailing in Leonardtown, MD",
    },
    eyebrow: "Interior · Exterior · Engine bay",
    intro:
      "Not a drive-thru wash. Real interior & exterior detailing by hand — paint, glass, trim, wheels, carpets, jambs, the stuff everyone else skips. Drop it off before work, pick it up after, and see your reflection in the paint.",
    included: [
      { title: "Exterior Detail", body: "Detailed exterior wash of paint, glass, trim, wheels and tires." },
      { title: "Interior Detail", body: "In-depth interior detail, carpet cleaning, pet hair removal and trunk cleaning." },
      { title: "Full Interior & Exterior", body: "The whole car, inside and out. Regular price $350. Polishing isn't included — that's paint correction." },
      { title: "Engine Bay & Frunk/Trunk", body: "Engine bay detail and frunk or trunk area detail, so it's clean where it counts." },
      { title: "Paint Decontamination", body: "Mechanical (clay) plus chemical (iron/fallout) decon to pull out what washing can't." },
      { title: "Tire Coating", body: "A rich black finish that finishes the look." },
      { title: "Fleet & Work Trucks", body: "Keep the whole fleet looking professional. We've detailed a local fleet since 2022." },
    ],
    forWho: [
      "Daily drivers that need a reset (kids, pets, road trips — we've seen it)",
      "Anyone selling or trading in and wants top dollar",
      "Busy people — drop off before work, pick up after",
      "Businesses with work trucks and fleets",
    ],
    proof: {
      headline: "“Could see my own reflection in my white paint.”",
      body: "Full exterior details, interiors kids have wrecked, and fleets kept spotless since 2022 — the reviews say it better than we can.",
      reviewIds: ["blake-a", "carah-p", "jacob-w"],
    },
    pricing: [
      { label: "Full Interior & Exterior Detail", value: "$350", note: "Polishing not included." },
      { label: "Exterior or interior only", value: "Quote", note: "Based on vehicle size and condition." },
    ],
    faqs: [
      { q: "Can I drop my car off before work?", a: "Yes. Plenty of customers drop off in the morning and pick up after work — the shop opens at 8:00 AM on weekdays and is open until 8:00 PM." },
      { q: "Does the full detail include polishing?", a: "No. The full interior & exterior detail is a deep clean inside and out. Removing swirls and scratches is paint correction, which we quote separately." },
      { q: "Can you get pet hair out?", a: "Yes — pet hair removal is part of our interior detail." },
      { q: "Do you detail engine bays?", a: "Yes. Engine bay and frunk/trunk area details are available on their own or added to any detail." },
    ],
  },
  {
    slug: "ceramic-coating",
    name: "Ceramic Coating & Paint Protection",
    short: "Ceramic Coating",
    card: "IGL Certified Installer. Sealants to 4-year professional coatings — paint, glass, wheels, PPF, everything.",
    accent: "igl",
    photo: "gmc-at4x-igl",
    photoAlt: "Red GMC Sierra 2500HD AT4X with a fresh 4-year IGL ceramic coating, glossy paint reflecting the trees",
    seo: {
      title: "Ceramic Coating in Leonardtown, MD | IGL Certified Installer | Mike's Automotive Detailing",
      description:
        "IGL Coatings Dealer & Certified Installer in Leonardtown, MD. 3-month sealants, 6–9 month ceramic sealants and 4-year IGL professional ceramic coatings for paint, glass, wheels, PPF and more.",
      h1: "Ceramic Coating in Leonardtown, MD",
    },
    eyebrow: "IGL Coatings Certified Installer",
    intro:
      "Ceramic is our #1 specialty. As an IGL Coatings Dealer & Certified Installer we can coat everything — paint, glass, PPF, wheels, door jambs, engine bay, carbon fiber, trim and plastics. Water beads and slides right off. Dirt doesn't stick. Gloss for years.",
    included: [
      { title: "Paint coating", body: "Single-stage protection layered on properly prepped, decontaminated paint." },
      { title: "Glass coating", body: "Ceramic windshield and glass treatment so rain sheets off." },
      { title: "Wheel coating", body: "Brake dust and road grime wipe off instead of baking on." },
      { title: "PPF, trim & plastics", body: "Coat your PPF, carbon fiber, trim and plastics too." },
      { title: "Jambs & engine bay", body: "The places nobody looks — until they do." },
      { title: "Aftercare links", body: "You get the product links to maintain your finish the right way." },
    ],
    forWho: [
      "New vehicles you want to keep looking new",
      "Black and dark paint that shows everything",
      "Trucks that see Southern Maryland road salt every winter",
      "Show cars and weekend toys",
    ],
    proof: {
      headline: "“Like it came straight off the show room floor.”",
      body: "Jason's '86 Monte Carlo SS got a light polish and IGL Professional Arcane 4-year coating — updates by text, call and video the whole way.",
      reviewIds: ["jason-h", "anthony-o", "danielle-k"],
    },
    pricing: [
      { label: "3-Month Paint & Exterior Sealant", value: "Quote", note: "Great before winter." },
      { label: "6–9 Month Ceramic Sealant", value: "Quote" },
      { label: "IGL Professional 4-Year Ceramic Coating", value: `from $${prices.ceramicFrom.toLocaleString()}`, note: "Depends on vehicle size and condition." },
    ],
    faqs: [
      { q: "What's the difference between a sealant and a ceramic coating?", a: "Think of it as a ladder. Our 3-month paint & exterior sealant adds gloss, water repellency and winter protection. The 6–9 month ceramic sealant lasts longer. The IGL Professional 4-year ceramic coating is the top tier — the longest-lasting protection, and it can go on everything." },
      { q: "Are you IGL certified?", a: "Yes. We're an IGL Coatings Dealer & Certified Installer." },
      { q: "Can you coat wheels, glass, PPF and the engine bay?", a: "Yes — everything: paint, glass, PPF, wheels, door jambs, engine bay, carbon fiber, trim and plastics." },
      { q: "How much does a ceramic coating cost?", a: `IGL ceramic coating packages start at $${prices.ceramicFrom.toLocaleString()}, depending on vehicle size and condition. Text a few photos for an exact quote.` },
      { q: "How do I take care of it after?", a: "We send you the product links to maintain the finish, and walk you through it when you pick up." },
    ],
    feature: "water",
  },
  {
    slug: "paint-correction",
    name: "Paint Correction",
    short: "Paint Correction",
    card: "Swirls, haze, scratches, etched water spots, wet-sanding marks. Cut, polish, enhance — within safe limits.",
    accent: "red",
    photo: "mike-polisher-c8",
    photoAlt: "Mike Tippett holding a dual-action polisher beside a black C8 Corvette",
    seo: {
      title: "Paint Correction in Leonardtown, MD | Swirl & Scratch Removal | Mike's Automotive Detailing",
      description:
        "Paint correction in Southern Maryland: compounding, polishing and paint enhancement to remove swirl marks, haze, scratches and etched water spots. Headlight restoration too.",
      h1: "Paint Correction in Leonardtown, MD",
    },
    eyebrow: "Cut · Polish · Enhance",
    intro:
      "Swirl marks, haze, scratches, wet-sanding marks, polish and wax stains — even a previous detailer's chemical spotting and etched water spots. We correct within safe limits and we'll tell you the truth about what your clear coat can take.",
    included: [
      { title: "Heavy compounding cut", body: "For deeper defects — only when the paint can afford it." },
      { title: "Polish", body: "Refines the finish to that deep, wet gloss." },
      { title: "Paint enhancement", body: "A lighter one-step that pops gloss and color without removing much clear." },
      { title: "Scratch removal", body: "Spot correction for the scratches that bug you every time you walk up." },
      { title: "Headlight restoration", body: "Yellow, hazy headlights back to clear." },
      { title: "Lock it in", body: "Finish with a sealant or IGL ceramic coating so it stays that way." },
    ],
    forWho: [
      "Black paint that looks hazy grey in the sun",
      "Cars with swirls from automatic washes",
      "Anyone burned by a previous detailer",
      "New cars with thin factory clear coat",
    ],
    proof: {
      headline: "Honest advice > upselling.",
      body: "A 2025 Z06 came in. GM's factory clear coat is thin, so instead of a heavy cut Mike recommended a polish — leaving the owner clear coat for UV protection down the road. And a Scat Pack with wet-sanding marks, acid-proof etched water spots and swirling so bad the black looked hazy grey? It left glossy and protected.",
      reviewIds: ["danielle-k", "jason-h"],
    },
    pricing: [{ label: "Paint correction", value: "Quote", note: "Depends on paint condition — text photos in daylight." }],
    faqs: [
      { q: "Do you do paint correction on thin factory clear coat?", a: "Yes — carefully. On a 2025 Z06 with GM's thin factory clear, Mike recommended a polish instead of a heavy cut so the owner keeps clear coat for future UV protection. We'll always recommend the safest option that gets the result." },
      { q: "Can you remove every scratch?", a: "We remove what's safely removable. If a scratch is through the clear coat, we'll tell you straight instead of burning through your paint chasing it." },
      { q: "Can you fix etched water spots?", a: "Often, yes. We've corrected etched water spots that acid couldn't remove — within safe limits of your clear coat." },
      { q: "Do you restore headlights?", a: "Yes, headlight restoration is available on its own or with any detail." },
    ],
    feature: "process",
  },
  {
    slug: "lighting",
    name: "Custom Lighting",
    short: "Lighting",
    card: "LowGlow Certified Dealer & Installer. Underglow, rock lights, starlight headliners, ambient kits — no exposed wiring.",
    accent: "neon",
    photo: "c8-underglow-bay",
    photoAlt: "Black C8 Corvette with doors up and red underglow lit, under the hexagon LED ceiling at the Leonardtown shop",
    seo: {
      title: "Underglow, Starlight Headliners & Ambient Lighting in Leonardtown, MD | LowGlow Certified | Mike's",
      description:
        "LowGlow Certified Dealer & Installer in Southern Maryland. Exterior underglow, rock lights, starlight headliners and interior ambient lighting installed like factory — no exposed wiring.",
      h1: "Custom Lighting in Leonardtown, MD",
    },
    eyebrow: "LowGlow Certified Dealer & Installer",
    intro:
      "Underglow is widely hated — but widely loved if done right. We install LowGlow lighting like it came from the factory: clean connections, no exposed components ANYWHERE. Buy a kit, get a kit installed, or both.",
    included: [
      { title: "Exterior underglow", body: "Turn heads day or night — wired clean, switched right." },
      { title: "Rock lights", body: "For trucks and Jeeps that actually go places." },
      { title: "Starlight headliners", body: "Bring the night sky inside your ride." },
      { title: "Interior ambient lighting", body: "Custom colors, endless vibes, factory-looking install." },
      { title: "Vehicle accessories", body: "Backup cameras, dash cameras — all vehicle accessories installed." },
      { title: "& more", body: "Ask about anything that lights up." },
    ],
    forWho: [
      "Cars & trucks that deserve a night-time presence",
      "Anyone who's seen a bad install and wants it done right",
      "DIYers who just want the kit",
      "People who want factory-looking OEM installs",
    ],
    proof: {
      headline: "No exposed wiring. Anywhere.",
      body: "On a 2025 C8 Z06 underglow install, Mike re-ran and extended the supplied harness so the cutoff switch sits inside the car and nothing is exposed at the battery. Clean connections now means no long-term issues later.",
      reviewIds: ["danielle-k", "anthony-o"],
    },
    pricing: [
      { label: "LowGlow kits", value: "Buy / install / both" },
      { label: "Install", value: "Quote", note: "Depends on the vehicle and kit." },
    ],
    faqs: [
      { q: "Will your lighting install look factory?", a: "That's the whole point. Clean connections and no exposed components anywhere — we go the extra mile so installs don't cause long-term issues." },
      { q: "Can I just buy a LowGlow kit?", a: "Yes. Buy a kit, get a kit installed, or both. We're a LowGlow Certified Dealer & Installer." },
      { q: "Do you install backup and dash cameras?", a: "Yes — backup cameras, dash cameras and all vehicle accessories." },
    ],
    feature: "lights",
  },
  {
    slug: "car-audio",
    name: "Custom Car Audio",
    short: "Audio",
    card: "Factory upgrades to custom enclosures. Come in and test it with any song you want.",
    accent: "red",
    photo: "shop-hex-bay",
    photoAlt: "The new Leonardtown shop bay under a hexagon LED ceiling, where customers can demo car audio",
    seo: {
      title: "Custom Car Audio in Leonardtown, MD | Subwoofers & Stereo Upgrades | Mike's Automotive Detailing",
      description:
        "Car audio in Southern Maryland: factory stereo upgrades, custom subwoofer enclosures and speaker installs with clean wiring. Come test the system with your own song.",
      h1: "Custom Car Audio in Leonardtown, MD",
    },
    eyebrow: "Budget builds to custom",
    intro:
      "Want to shake the neighborhood? From budget-friendly factory upgrades to custom-made audio equipment — subwoofer enclosures, speakers, and top-notch clean wiring. Come in and play whatever song you'd like.",
    included: [
      { title: "Factory stereo upgrades", body: "Better sound without ripping the dash apart." },
      { title: "Custom subwoofer enclosures", body: "Built for your vehicle and your space." },
      { title: "Speaker installs", body: "Clarity you can actually hear at highway speed." },
      { title: "Clean wiring", body: "Top-notch, hidden, done right — same standard as our lighting." },
      { title: "In-shop listening demo", body: "Bring your playlist. Hear it before you buy." },
      { title: "Name brands", body: "Skar Audio, Focal, Memphis, Sundown, JL Audio, AudioControl, Rockford Fosgate and more." },
    ],
    forWho: ["Factory systems that sound flat", "Bass heads", "Anyone who wants it clean and reliable", "Budget builds — we'll make it hit"],
    proof: {
      headline: "Come in. Play any song.",
      body: "Pick your track, turn it up, and hear the difference in person at the shop on Point Lookout Rd.",
      reviewIds: ["anthony-o"],
    },
    pricing: [{ label: "Audio builds", value: "Quote", note: "Budget to custom." }],
    faqs: [
      { q: "Can I hear the audio before I buy?", a: "Yes! Come in and play whatever song you'd like." },
      { q: "Do you do budget builds?", a: "Yes — from budget builds to custom-made audio equipment." },
      { q: "What audio brands do you install?", a: "Skar Audio, Focal, Memphis Car Audio, Sundown Audio, JL Audio, AudioControl, Rockford Fosgate and more. Ask about anything you have your eye on." },
    ],
    feature: "audio",
  },
  {
    slug: "window-tint",
    name: "Window Tint",
    short: "Tint",
    card: "Bubble-free tint on the trucks other shops won't touch. Tint removal from $20/window.",
    accent: "red",
    photo: "tint-lucid-gravity-front",
    photoAlt: "Grey Lucid Gravity with freshly tinted windows under the hexagon LED ceiling in the shop",
    seo: {
      title: "Window Tint & Tint Removal in Leonardtown, MD | Mike's Automotive Detailing",
      description:
        "Window tint installs and tint removal from $20/window in Leonardtown and Southern Maryland. Clean, bubble-free installs — even on trucks that are tough to tint.",
      h1: "Window Tint in Leonardtown, MD",
    },
    eyebrow: "Install · Removal",
    intro:
      "Clean, bubble-free window tint — even on trucks that are notoriously difficult to tint. Got pulled over for your tint, or want to go darker or lighter? Tint removal starts at $20 a window.",
    included: [
      { title: "Window tint installs", body: "Flawless, clean edges, no bubbles." },
      { title: "Tint removal", body: `From $${prices.tintRemovalPerWindow}/window — glue and all.` },
      { title: "Go darker or lighter", body: "Remove the old film and start fresh." },
    ],
    forWho: ["Got a ticket for your tint", "Old purple, bubbling film", "Trucks other shops passed on", "Fresh new rides"],
    proof: {
      headline: "“Guess Mike didn't get the memo.”",
      body: "A truck that's notoriously difficult to tint — not a single blemish or bubble. And when the T.N. Bowes Heating & Air crew picked up their van? Hit play.",
      reviewIds: ["fb-tint"],
      video: "tnb-tint-a1",
    },
    pricing: [
      { label: "Tint removal", value: `from $${prices.tintRemovalPerWindow}/window` },
      { label: "Tint install", value: "Quote" },
    ],
    faqs: [
      { q: "Do you remove tint?", a: `Yes, tint removal starts at $${prices.tintRemovalPerWindow} per window.` },
      { q: "How dark can I go?", a: "Ask us in the shop — we'll talk through your options for your vehicle. We don't guess at legal limits over the internet." },
    ],
    feature: "tint",
  },
  {
    slug: "fleet",
    name: "Fleet & Work Truck Detailing",
    short: "Fleet",
    card: "Work trucks, vans and fleets kept spotless — a local fleet has trusted us since 2022.",
    accent: "red",
    photo: "tnb-van-fleet",
    photoAlt: "T.N. Bowes Heating & Air Conditioning service van in the hex-lit bay at Mike's shop",
    seo: {
      title: "Fleet & Work Truck Detailing in Southern Maryland | Mike's Automotive Detailing",
      description:
        "Fleet, work truck and work van detailing and window tint for Southern Maryland businesses. Keep every vehicle looking professional. Trusted by a local fleet since 2022.",
      h1: "Fleet & Work Truck Detailing in Southern Maryland",
    },
    eyebrow: "For businesses",
    intro:
      "Your trucks are rolling billboards. We keep business fleets and work trucks spotless so your company looks as professional as the work you do — on a schedule that works for you.",
    included: [
      { title: "Interior & exterior", body: "Work-truck interiors that actually come clean." },
      { title: "Protection", body: "Sealants or ceramic to make the next wash faster." },
      { title: "Window tint", body: "Clean, bubble-free tint for work vans and trucks — like the T.N. Bowes Heating & Air van." },
      { title: "Scheduling", body: "Drop-off windows that keep your crews moving." },
    ],
    forWho: ["Contractors & HVAC companies", "Service vans", "Dealerships", "Anyone running more than one vehicle"],
    proof: {
      headline: "Spotless since 2022.",
      body: "A commercial customer has trusted Mike with their truck fleet since 2022. And here's the T.N. Bowes Heating & Air crew picking up their service van.",
      reviewIds: ["kirk-b"],
      video: "tnb-tint-a1",
    },
    pricing: [{ label: "Fleet programs", value: "Quote", note: "Based on fleet size and schedule." }],
    faqs: [{ q: "Do you detail fleets and work trucks?", a: "Yes. We've kept a local fleet spotless since 2022. Call or text to set up a schedule." }],
  },
];

export const serviceBySlug = (slug: ServiceSlug) => services.find((s) => s.slug === slug)!;

/** Home-page grid: 6 cards (Tint card also covers accessories). */
export const homeServiceCards: { slug: ServiceSlug; title: string; blurb: string; icon: string }[] = [
  { slug: "auto-detailing", title: "Auto Detailing", blurb: services[0].card, icon: "spray" },
  { slug: "ceramic-coating", title: "Ceramic Coating", blurb: services[1].card, icon: "shield" },
  { slug: "paint-correction", title: "Paint Correction", blurb: services[2].card, icon: "polish" },
  { slug: "lighting", title: "Custom Lighting", blurb: services[3].card, icon: "bulb" },
  { slug: "car-audio", title: "Car Audio", blurb: services[4].card, icon: "speaker" },
  { slug: "window-tint", title: "Tint & Accessories", blurb: "Bubble-free tint, tint removal from $20/window, backup & dash cams — all vehicle accessories installed.", icon: "tint" },
];

/** Options shown in the quote builder. */
export const quoteServiceOptions = [
  "Exterior Detail",
  "Interior Detail",
  "Full Interior & Exterior Detail",
  "Engine Bay / Frunk Detail",
  "Paint Decontamination",
  "3-Month Sealant",
  "6–9 Month Ceramic Sealant",
  "IGL 4-Year Ceramic Coating",
  "Glass / Wheel Ceramic",
  "Paint Correction",
  "Scratch Removal",
  "Headlight Restoration",
  "Underglow / Rock Lights",
  "Starlight Headliner",
  "Ambient Lighting",
  "Car Audio",
  "Window Tint",
  "Tint Removal",
  "Backup / Dash Camera",
  "Fleet Detailing",
];

/* ──────────────────────────── Detailing process ──────────────────────────── */
export const processSteps: { title: string; body: string; photo?: PhotoSlug; alt?: string }[] = [
  { title: "Detailed Wash", body: "Foam, contact wash, wheels, tires, jambs. Every panel, by hand.", photo: "z06-foam-wash", alt: "Corvette Z06 covered in thick foam during a detailed wash" },
  { title: "Mechanical Decontamination", body: "Clay pulls bonded contamination out of the paint so it feels like glass.", photo: "jeep-gladiator", alt: "Jeep Gladiator after a wash plus mechanical and chemical decontamination" },
  { title: "Chemical Decontamination", body: "Iron and fallout remover dissolves what clay can't reach.", photo: "ford-explorer", alt: "Ford Explorer after a full exterior detail with paint decontamination" },
  { title: "Compound (if needed)", body: "Only when the paint needs it — and only when the clear coat can afford it.", photo: "mike-polisher-c8", alt: "Mike holding a polisher next to a black Corvette" },
  { title: "Polish", body: "Refine to a deep, wet, mirror finish.", photo: "monte-carlo-gloss", alt: "Mirror reflections in the black paint of an '86 Monte Carlo SS after a light polish and IGL coating" },
  { title: "Ceramic Coating", body: "Lock it in with IGL protection that lasts.", photo: "gmc-at4x-igl", alt: "Red GMC AT4X with a glossy 4-year IGL ceramic coating" },
];

/* ──────────────────────────── Protection ladder ──────────────────────────── */
export const protectionTiers = [
  { name: "Paint & Exterior Sealant", duration: "3 months", level: 1, points: ["Gloss boost", "Water repellency", "Winter protection"], price: "Quote" },
  { name: "Ceramic Sealant", duration: "6–9 months", level: 2, points: ["Longer-lasting slickness", "Strong water beading", "Easier washes"], price: "Quote" },
  {
    name: "IGL Professional Ceramic Coating",
    duration: "4 years",
    level: 3,
    points: ["Our top tier", "Paint, glass, PPF, wheels, jambs, engine bay, carbon, trim & plastics", "Product links for aftercare"],
    price: `from $${prices.ceramicFrom.toLocaleString()}`,
  },
];

/* ──────────────────────────────── Reviews ────────────────────────────────── */
// Real quotes only. Trim with "…" if needed — never change the words.
export type Review = { id: string; name: string; source: "Google" | "Facebook" | "Google & Facebook"; quote: string; tags: ServiceSlug[] };

export const reviews: Review[] = [
  {
    id: "jason-h",
    name: "Jason H.",
    source: "Google",
    quote:
      "Mike is the best, great personality, great customer service, very professional, and very knowledgeable! He ceramic coated my 86 monte carlo SS and made it look like it came straight off the show room floor… He kept his word on the time limit and kept me informed every step of the way via text, calls, and video. He is the one and only person I will trust with detailing…",
    tags: ["ceramic-coating", "paint-correction"],
  },
  { id: "blake-a", name: "Blake A.", source: "Google", quote: "Mike hooked me up with a full exterior detail and did an amazing job. Could see my own reflection in my white paint. Would 100% recommend.", tags: ["auto-detailing"] },
  { id: "kirk-b", name: "Kirk B.", source: "Google", quote: "Mike has been taking care of our fleet since 2022, and has always left the trucks spotless. 100% recommend to anyone that needs professional detailing done!!", tags: ["fleet", "auto-detailing"] },
  { id: "anthony-o", name: "Anthony O.", source: "Google", quote: "Mike is definitely the man for all of your detailing and ceramic coating needs!", tags: ["ceramic-coating"] },
  {
    id: "danielle-k",
    name: "Danielle K.",
    source: "Google & Facebook",
    quote:
      "…His attention to detail is unmatched, and you can tell he puts his heart into what he does. He doesn't just rush through a job to get it done; he takes his time and makes sure everything is done right. My car looks absolutely amazing…",
    tags: ["auto-detailing"],
  },
  { id: "carah-p", name: "Carah P.", source: "Google", quote: "Had Michael detail my car and I swear it looks better than when I bought it! My kids take a toll on my car and he was able to make it look so good! So happy with how it turned out and will always call Michael from now on!!", tags: ["auto-detailing"] },
  {
    id: "jacob-w",
    name: "Jacob W.",
    source: "Google & Facebook",
    quote:
      "Took my RAV4 to Mike for an exterior detail and it looks great! I dropped it off before work and picked it up after, so it didn't take anything out of my day. He was easy to work with, and you can tell he takes his time…",
    tags: ["auto-detailing"],
  },
  {
    id: "peachy-g",
    name: "Peachy G.",
    source: "Google",
    quote: "Mike is awesome! He is professional, flexible, punctual, and detail-oriented. I appreciate how openly he communicated about the issues I was experiencing, answered all my questions…",
    tags: [],
  },
  {
    id: "fb-tint",
    name: "Facebook review",
    source: "Facebook",
    quote:
      "…not a single blemish or bubble. Was fast, courteous, and just an all around real professional. These trucks are notoriously difficult to tint I've been told, guess Mike didn't get the memo.",
    tags: ["window-tint"],
  },
];
export const reviewById = (id: string) => reviews.find((r) => r.id === id);

/* ──────────────────────────────── Gallery ────────────────────────────────── */
export type GalleryCategory = "Detailing" | "Ceramic" | "Tint" | "Lighting" | "Audio" | "Fleet";
export const galleryCategories: GalleryCategory[] = ["Detailing", "Ceramic", "Tint", "Lighting", "Audio", "Fleet"];
export type GalleryItem = {
  /** A real photo… */
  photo?: PhotoSlug;
  /** …or a drawn illustration when there's no clean photo yet. */
  art?: "underglow";
  title: string;
  caption: string;
  alt: string;
  categories: GalleryCategory[];
};
export const gallery: GalleryItem[] = [
  { photo: "c8-underglow-bay", title: "C8 Corvette — underglow install", caption: "Red underglow wired clean, lit up under the hex lights in the new bay.", alt: "Black C8 Corvette with doors up and red underglow glowing on the shop floor under hexagon LED lights", categories: ["Lighting"] },
  { photo: "chevelle-71-front", title: "'71 Chevelle SS", caption: "Ceramic coating — deep gloss on the burgundy paint and chrome.", alt: "Burgundy 1971 Chevrolet Chevelle SS on chrome wheels after a ceramic coating, under the hex lights with an American flag on the wall", categories: ["Ceramic"] },
  { photo: "c6-corvette-bay", title: "Red C6 Corvette", caption: "Full interior & exterior detail.", alt: "Red C6 Chevrolet Corvette with chrome wheels after a full interior and exterior detail, in the hex-lit bay at dusk", categories: ["Detailing"] },
  { photo: "gmc-at4x-igl", title: "2026 GMC 2500HD AT4X", caption: "Wash, mechanical + chemical decon, polish, 4-year IGL ceramic coating.", alt: "Red 2026 GMC Sierra 2500HD AT4X after polish and 4-year IGL ceramic coating", categories: ["Ceramic", "Detailing"] },
  { photo: "monte-carlo-gloss", title: "Procharged 434ci '86 Monte Carlo SS", caption: "Light polish + IGL Professional Arcane 4-year ceramic coating.", alt: "Mirror-like reflections in the black paint of an '86 Monte Carlo SS after IGL coating", categories: ["Ceramic"] },
  { photo: "z06-frunk-engine-bay", title: "2025 C8 Z06", caption: "Wash, frunk + engine bay detail, decon, paint enhancement, professional 4-year ceramic on everything — glass, paint, PPF, wheels, jambs, engine bay, carbon fiber, trim.", alt: "Detailed frunk and engine bay of a 2025 Corvette C8 Z06", categories: ["Ceramic", "Detailing"] },
  { photo: "jeep-gladiator", title: "Jeep Gladiator", caption: "Detailed wash, mechanical + chemical decon, 6-month ceramic sealant.", alt: "Grey Jeep Gladiator after wash, decontamination and ceramic sealant", categories: ["Detailing", "Ceramic"] },
  { photo: "ford-explorer", title: "2021 Ford Explorer", caption: "Full exterior detail, paint decon, 6–9 month sealant.", alt: "Grey 2021 Ford Explorer after a full exterior detail", categories: ["Detailing"] },
  { photo: "tint-lucid-gravity-front", title: "Lucid Gravity — window tint", caption: "Fresh tint on a Lucid Gravity, under the hex lights.", alt: "Grey Lucid Gravity with freshly tinted windows under the hexagon LED ceiling in the shop", categories: ["Tint"] },
  { photo: "tnb-van-fleet", title: "T.N. Bowes Heating & Air — service van", caption: "Fleet work: bubble-free window tint on a Ford Transit service van.", alt: "Red T.N. Bowes Heating & Air Conditioning Ford Transit van under the hexagon LED ceiling", categories: ["Fleet", "Tint"] },
  { photo: "tint-chevy-malibu", title: "Chevy Malibu — window tint", caption: "Dark, even tint on a black Malibu.", alt: "Black Chevrolet Malibu with dark tinted windows in the shop bay under the hexagon LED ceiling", categories: ["Tint"] },
  { photo: "z06-foam-wash", title: "2025 C8 Z06 — the wash", caption: "Foam first, always. Every detail starts with a detailed wash.", alt: "Corvette Z06 covered in thick foam during a detailed wash", categories: ["Detailing"] },
  { photo: "chevy-trax", title: "2025 Chevy Trax", caption: "Polish + ceramic coating.", alt: "Silver 2025 Chevy Trax after polish and ceramic coating", categories: ["Ceramic"] },
  { photo: "toyota-tacoma", title: "Toyota Tacoma", caption: "Exterior detail.", alt: "Black Toyota Tacoma after an exterior detail", categories: ["Detailing"] },
  { photo: "shop-hex-bay", title: "The new shop", caption: "The hex-lit bay at 26005 Point Lookout Rd — where the audio demos and the gloss happen.", alt: "Black supercar with doors open under the hexagon LED ceiling of the new Leonardtown shop", categories: ["Lighting", "Audio"] },
  { photo: "chevelle-71-rear", title: "'71 Chevelle SS — rear", caption: "Ceramic coating. The gloss holds from every angle.", alt: "Rear three-quarter view of a burgundy 1971 Chevelle SS with chrome bumper and wheels under the hexagon LED ceiling", categories: ["Ceramic"] },
  { photo: "c6-corvette-flag", title: "C6 Corvette — reflections", caption: "Full exterior detail — clear enough to read the flag in the paint.", alt: "The American flag on the shop wall reflected in the glossy red fender of a C6 Corvette", categories: ["Detailing"] },
  { photo: "c6-corvette-interior", title: "C6 Corvette — interior", caption: "Full interior detail — the inside gets the same attention.", alt: "Clean black leather interior of a red C6 Corvette seen through the open driver's door", categories: ["Detailing"] },
  { photo: "tint-lucid-gravity-side", title: "Lucid Gravity — side glass", caption: "Window tint. Clean edges on every pane.", alt: "Side view of a grey Lucid Gravity with dark tinted side windows in the shop bay", categories: ["Tint"] },
  { photo: "tint-honda-civic", title: "Honda Civic — window tint", caption: "Window tint on a grey Civic sedan.", alt: "Grey Honda Civic sedan with dark tinted windows parked in front of autumn trees", categories: ["Tint"] },
  { photo: "mike-pressure-wash", title: "On the job", caption: "Real person, real work.", alt: "Mike pressure-washing a car, wearing a Mike's Automotive Detailing IGL shirt", categories: ["Detailing"] },
];

/* ──────────────────────────────── Videos ─────────────────────────────────── */
// Clips live in public/videos/<slug>.mp4 with a poster at public/videos/<slug>.webp.
// `sound: true` = tap to play with sound. `sound: false` = plays muted on a loop when on screen.
export type VideoSlug = "tnb-tint-a1" | "water-beading-sealant" | "lowglow-ambient" | "lowglow-starlight";
export type Video = { slug: VideoSlug; title: string; caption: string; label: string; width: number; height: number; sound: boolean };
export const videos: Record<VideoSlug, Video> = {
  "tnb-tint-a1": {
    slug: "tnb-tint-a1",
    title: "“My man Mike — A1.”",
    caption: "The T.N. Bowes Heating & Air crew picking up their service van with fresh tint.",
    label: "Video: a T.N. Bowes Heating & Air technician next to their red service van says “My man Mike, A1. Check out them tints, baby — woo!”",
    width: 720,
    height: 1280,
    sound: true,
  },
  "water-beading-sealant": {
    slug: "water-beading-sealant",
    title: "Watch it bead.",
    caption: "Rinse after a 3-month paint sealant — water beads up and sheets right off.",
    label: "Video: pressure-washer rinse on a black Toyota hood under the hex lights; water beads and sheets off the sealed paint",
    width: 720,
    height: 896,
    sound: false,
  },
  // LowGlow's own clips for the Lighting page examples (see lightingExamples). Not Mike's work: keep them out of galleryVideos.
  "lowglow-ambient": {
    slug: "lowglow-ambient",
    title: "Interior ambient lighting",
    caption: "LowGlow ambient lighting kit.",
    label: "Video: LowGlow ambient lighting kit cycling rainbow colors across a car's dash, doors and center console",
    width: 606,
    height: 1080,
    sound: false,
  },
  "lowglow-starlight": {
    slug: "lowglow-starlight",
    title: "Starlight headliner",
    caption: "LowGlow starlight headliner kit.",
    label: "Video: LowGlow starlight headliner shimmering in shifting colors on a car ceiling at night",
    width: 720,
    height: 1280,
    sound: false,
  },
};
/** Clips shown in the gallery's "On video" row, in order. Add Mike-at-work clips here. */
export const galleryVideos: VideoSlug[] = ["tnb-tint-a1", "water-beading-sealant"];

/* ──────────────────────────────── Audio brands ───────────────────────────── */
// Official logos in public/images/brands (shown flat white). width/height = the file's proportions.
// No `file` → the name is shown as text until we have the official logo. `scale` nudges a logo's size by eye (1 = default).
export const audioBrands: { name: string; file?: string; width: number; height: number; scale?: number }[] = [
  { name: "Skar Audio", file: "skar.svg", width: 1991, height: 606 },
  { name: "Focal", file: "focal.svg", width: 284, height: 59 },
  { name: "Memphis Car Audio", file: "memphis.png", width: 640, height: 93 },
  { name: "Sundown Audio", file: "sundown.png", width: 640, height: 172 },
  { name: "JL Audio", file: "jl-audio.png", width: 600, height: 565, scale: 0.95 },
  { name: "Rockford Fosgate", file: "rockford-fosgate.svg", width: 183, height: 31 },
  { name: "AudioControl", file: "audiocontrol.svg", width: 257, height: 21 },
];

/* ─────────────────────────────── Refer a friend ──────────────────────────── */
// Customers make a personal link on /refer. When a friend opens it, the friend's quote
// request arrives with "Referred by: <name>", so Mike knows who to thank.
export const referral = {
  forYou: "10% off your next service", // Mike (Nov 2026): 10% off for both people
  forFriend: "10% off their first service",
  terms:
    "Reward applies after your friend's first paid service. New customers only. One reward per new customer. Rewards can't be exchanged for cash or combined with other offers.", // [CONFIRM]
};

/* ──────────────────────────────── Gift cards ─────────────────────────────── */
// Fill in whichever Mike sets up. Until then, "Text Mike to order" is always there.
//  • squareUrl – Square eGift Card page (Square Dashboard → Gift Cards → eGift cards). Buyers pay by card,
//    the card is emailed/texted to the recipient and can be added to Apple Wallet.
//  • venmo     – Venmo *Business* profile username (no @). Personal Venmo can't be used for business payments.
//  • paypal    – PayPal.me username.
export const giftCards = {
  squareUrl: "", // [CONFIRM]
  venmo: "", // [CONFIRM]
  paypal: "MikesAutoCareService", // paypal.me/MikesAutoCareService (from Mike, Nov 2026)
  amounts: [50, 100, 150, 250, 350],
  terms: "Good toward any service at Mike's Automotive Detailing. No cash value. Treat it like cash — Mike can look up and reissue a lost certificate.", // [CONFIRM]
};

/* ──────────────────────────────── Apparel ──────────────────────────────────── */
// Hoodie preorders on /apparel. The form emails each order to Mike (same inbox as quotes),
// then the customer pays the total with PayPal (paypal.me link below, amount pre-filled).
// PayPal.me can't tell the website a payment went through, so match each order email
// to a PayPal payment (the customer is asked to put their name in the PayPal note).
//  • open: false → the form is replaced with "Preorders are closed — text Mike".
//  • taxRate: Maryland sales tax (6%). Charged on the hoodies; shipping is not taxed
//    (Maryland doesn't tax a separately stated delivery charge). Set taxShipping: true to change that.
export const apparel = {
  open: true,
  paypal: "MikesAutoCareService", // paypal.me/MikesAutoCareService
  item: {
    name: "Shop Hoodie",
    color: "Black",
    price: 45,
    description:
      "Heavyweight black pullover. Front: shop logo on the chest and “In GOD we MUST” with the cross. Back: the full Mike's Automotive Detailing sunset logo, the services list, IGL Coatings & LowGlow, and the website.",
  },
  sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
  maxQuantity: 10,
  shipping: 15, // flat rate per order
  taxRate: 0.06,
  taxShipping: false,
  pickupNote: "Pick up at the shop — 26005 Point Lookout Rd, Leonardtown. Mike will text you when it's in.",
  shipNote: "Flat $15 shipping, anywhere in the US. Mike will text you when it ships.",
  image: { src: "/images/apparel/shop-hoodie-front-back.webp", width: 1774, height: 887, alt: "Black Mike's Automotive Detailing hoodie, front and back" },
};

/* ──────────────────────── Lighting examples (LowGlow) ─────────────────────── */
// Shown on /lighting until Mike has his own ambient + starlight install photos.
// Photos and clips are LowGlow's own (lowglow.shop) and are credited on the page.
// Kept OFF the gallery on purpose: the gallery is only Mike's own work.
// When real photos arrive, swap them in here (or set `show: false` to hide the section).
export type LightingExample = {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  video: VideoSlug;
  photos: { slug: PhotoSlug; alt: string; position?: string }[];
  credit: string;
};

/** Audio page: before / after of a radio harness Mike rebuilt. Set show: false to hide the section. */
export const harnessFix = {
  show: true,
  eyebrow: "Clean wiring · Before & after",
  titleA: "We fix messes",
  titleB: "that other shops cause.",
  lead: "We do very clean installs. This radio harness came in from another shop — Mike rebuilt it from scratch.",
  before: {
    photo: "audio-harness-before",
    alt: "Radio wiring harness from another shop: a tangle of loose wires joined with bulky pink and blue crimp connectors",
    caption: "How it came in: bulky crimp connectors, loose ends and a tangle of wire.",
    position: "50% 50%",
  },
  after: {
    photo: "audio-harness-after",
    alt: "The rebuilt radio wiring harness: wires bundled and zip-tied, joints sealed in heat shrink, each wire labeled",
    caption: "The harness Mike made: bundled, tied, labeled and sealed in heat shrink.",
    position: "50% 50%",
  },
} as const;

// Tint page → "Fresh tint": Mike's own tint jobs. Add a job by adding a photo to
// scripts/process-images.mjs and a line here. `span` is the tile's place in the grid.
export const tintShowcase: {
  show: boolean;
  eyebrow: string;
  titleA: string;
  titleB: string;
  lead: string;
  shots: { photo: PhotoSlug; label: string; caption: string; alt: string; position?: string; shape: "wide" | "tall" | "banner" }[];
} = {
  show: true,
  eyebrow: "Fresh tint · Out of our bay",
  titleA: "Dark glass.",
  titleB: "Clean edges.",
  lead: "A few recent tint jobs. Look close at the edges: no bubbles, no gaps, no peeling corners.",
  shots: [
    {
      photo: "tint-lucid-gravity-side",
      label: "Lucid Gravity",
      caption: "Every side window done, even shade front to back.",
      alt: "Side view of a grey Lucid Gravity with dark tinted side windows in the shop bay",
      position: "50% 45%",
      shape: "wide",
    },
    {
      photo: "tint-chevy-malibu",
      label: "Chevy Malibu",
      caption: "Black car, dark tint, under the hex lights.",
      alt: "Black Chevrolet Malibu with dark tinted windows in the shop bay under the hexagon LED ceiling",
      position: "50% 60%",
      shape: "tall",
    },
    {
      photo: "tint-through-glass",
      label: "From the inside",
      caption: "Window halfway down. Below the glass edge you're looking through the tint. Above it, nothing.",
      alt: "View from inside a car through a half-lowered tinted window: the shop wall and American flag look darker through the tinted glass than above its edge",
      position: "50% 55%",
      shape: "tall",
    },
    {
      photo: "tint-honda-civic",
      label: "Honda Civic",
      caption: "Tinted and back outside in the daylight.",
      alt: "Grey Honda Civic sedan with dark tinted windows parked in front of autumn trees",
      shape: "banner",
    },
  ],
};

export const lightingExamples: { show: boolean; note: string; items: LightingExample[] } = {
  show: true,
  note: "These photos and clips come from LowGlow, the kits we install as a LowGlow Certified Dealer. Photos from our own bay are on the way.",
  items: [
    {
      id: "ambient",
      eyebrow: "Interior ambient lighting",
      title: "Your dash, any color.",
      body: "Slim light strips follow the dash, doors and console, so the whole cabin glows. Keep it subtle and factory-looking with one color, or run custom modes through every color. Your call.",
      video: "lowglow-ambient",
      photos: [
        { slug: "lowglow-ambient-rainbow", alt: "Car interior at night with multicolor ambient light strips along the dash, doors and center console", position: "50% 55%" },
        { slug: "lowglow-ambient-green", alt: "Convertible interior lit with green and pink ambient light strips", position: "50% 55%" },
        { slug: "lowglow-ambient-rear", alt: "View from the back seat of an SUV with ambient light strips glowing along the doors and dash", position: "50% 60%" },
      ],
      credit: "Photos & video: LowGlow",
    },
    {
      id: "starlight",
      eyebrow: "Starlight headliner",
      title: "The night sky, inside.",
      body: "Hundreds of fiber-optic stars are set into your headliner by hand. Pick a color, add twinkle and color-chasing animations, even a custom logo in the stars, with no wires or projectors in sight.",
      video: "lowglow-starlight",
      photos: [
        { slug: "lowglow-starlight-red", alt: "Car interior with a purple starlight headliner above a red-lit dash and steering wheel", position: "50% 30%" },
        { slug: "lowglow-starlight-seats", alt: "Open door view of bucket seats under a white starlight headliner", position: "50% 40%" },
        { slug: "lowglow-starlight-pink", alt: "Close-up of a starlight headliner in pink, purple and teal points of light", position: "50% 35%" },
      ],
      credit: "Photos & video: LowGlow · AMCJ Photos",
    },
  ],
};

/* ─────────────────────────────── General FAQ ─────────────────────────────── */
const travelAnswer =
  business.offersMobileService === true
    ? "Yes — mobile service is available anywhere in Southern Maryland for an added travel fee. During the cold season, all work is done at the shop on Point Lookout Rd. Call or text to set it up."
    : business.offersMobileService === false
      ? "Our work is done at the new shop on Point Lookout Rd, where we have the lighting, power and space to do it right."
      : "Most work happens at the new shop on Point Lookout Rd. Need on-site service? Call or text Mike and ask — he's covered all of Southern Maryland.";

export const faqs: { q: string; a: string }[] = [
  services[1].faqs[0],
  services[1].faqs[1],
  services[1].faqs[2],
  services[2].faqs[0],
  services[3].faqs[0],
  services[3].faqs[1],
  services[4].faqs[0],
  services[5].faqs[0],
  services[0].faqs[0],
  services[6].faqs[0],
  {
    q: "Where are you, and what are your hours?",
    a: "26005 Point Lookout Rd, Leonardtown, MD 20650 — look for our sign on the road board. Mon–Fri 8:00 AM–8:00 PM (closed 11:00 AM–2:00 PM for a midday break), Saturday 9:00 AM–3:00 PM, closed Sunday. Stop by any time we're open — we love when customers come in and chat.",
  },
  { q: "Do you travel?", a: travelAnswer },
];

/* ──────────────────────────────── Navigation ─────────────────────────────── */
/** Extra footer links. */
export const footerExtras = [
  { label: "Refer a Friend", href: "/refer" },
  { label: "Gift Cards", href: "/gift-cards" },
];

export const nav = [
  { label: "Gallery", href: "/gallery" },
  { label: "Reviews", href: "/reviews" },
  { label: "About", href: "/about" },
  { label: "Apparel", href: "/apparel" },
  { label: "Visit", href: "/contact" },
];

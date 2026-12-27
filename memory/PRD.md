# GOAT Sliders — PRD

## Original Problem Statement
Food brand website for "GOAT Sliders" (goatsliders.com). Brand palette: Forest Green #024423, Vibrant Orange #FE5E09, Golden Yellow #FECC06, Warm Cream #FFF7E8, Pure White #FFFFFF. Fonts: Archivo Black (display), Oswald Extra Light (body). Original sticker logo provided by owner. Product is SLIDERS, never burgers.

## User Personas
- Young crowds and students (quick meals)
- Foodies and slider lovers
- Offices and party orders
- Families and groups

## Core Requirements (static)
- 4 pages: Our Story, Menu, Contact Us, Place Your Order
- Menu front and center on home page
- Full menu with ₹ prices (veg 10, non-veg 6, sides, dessert, drinks)
- WhatsApp button, phone call button, contact/order form
- Online-only delivery brand (India)
- Differentiator: Fresh, made-to-order, quick; big flavour, fair prices

## Architecture
- React frontend (CRA + Tailwind + shadcn), FastAPI backend, MongoDB
- Pages: / (Our Story home with menu section), /menu, /contact, /order
- Backend: POST/GET /api/orders, POST/GET /api/enquiries
- Order flow: cart → details form → saved to MongoDB → opens WhatsApp with formatted order
- Logo at /frontend/public/assets/logo.png (owner's original)

## Implemented
- 2026-11-02: Full 4-page site with sticker-fast-food design (thick outlines, offset shadows), brand palette + fonts, full menu data, home page with menu above fold, menu page with all sections, contact page (form → /api/enquiries + WhatsApp + call buttons), order page (cart + form → /api/orders + WhatsApp handoff). Backend order/enquiry endpoints verified via curl. E2E order flow and contact form verified via screenshots (desktop + mobile).

## Implemented (cont.)
- 2026-11-02: Wired real contact numbers (WhatsApp +91 98186 96211, phone +91 99585 74744) across header/footer/contact/order flows. Added Party Crates section (home + contact) for office/event orders with WhatsApp "Plan My Crate" CTA. Cleaned logo file (removed grey background, now on warm cream) for proper display.

- 2026-11-02: Redesigned pages referencing goodflippin.com structure (adapted to GOAT palette, not their dark theme): full-width photo hero with dark-green gradient overlay, tabbed menu navigation (Veg/Non-Veg/Sides/Dessert/Drinks) on Home + Menu pages, split story panel (orange panel + photo), floating WhatsApp/call buttons bottom-left, prominent orange "Order Now" button in nav. Swapped hero/veg/chicken images for owner's real food photos (Italian Cheese Melt, Chicken Cheese Melt). Menu item names no longer repeat "Sliders"; "Italian Pizza" renamed "Italian Cheese Melt".

- 2026-11-02: Removed Golden Yellow from the entire site (owner request) — accents now Forest Green/Vibrant Orange/Cream/White only. Revamped home page into a proper multi-page structure: hero, ticker, Our Story teaser (read more → /story), video feature on green band, "What's Cooking" category cards linking to /menu, Why GOAT, Party Crates, contact teaser strip. Full menu, story, contact form and ordering live on their own pages.
- 2026-11-07: One-click ordering — sticky "Order in 1 Click" bar on the order page (no form required; details form now optional), per-item "Order" buttons on the menu page that open WhatsApp with that item prefilled, backend order fields made optional so orders save even without customer details.
- 2026-11-07: Cart sound effects (pop on add, ding on order placed) via WebAudio, no assets. "You Can Also Add" upsell strip on the order page (fries/nachos/brownies/drinks not yet in cart, one-tap add). Order email alerts via Emergent managed Resend — backend sends owner an email per order when OWNER_EMAIL is set in backend/.env (PENDING: owner's real email address needed).
- 2026-11-07: Brand packaging assets designed — seamless wrapping paper tile (logo pattern, /assets/wrapping-paper.png, print-ready 2048px) and a 6-sticker sheet (/assets/sticker-sheet.png): round logo sticker, "Slidin' Deliciously" oval, "Fresh Made-To-Order Quick", "The G.O.A.T of Sliders" banner, "Hot & Fresh", "100% Made Fresh To Order". Generator at /public/brand-kit.html.
- 2026-12-27: Full static HTML/CSS/JS version of the site created at /app/static-site/ (index.html, story.html, menu.html, contact.html, order.html, css/style.css, js/app.js, assets/). No React/build tools — hostable anywhere incl. GitHub Pages. All features work statically: tabbed menu, cart with sounds, upsells, one-click WhatsApp ordering, contact form → WhatsApp. Backend-only features (DB order saving, email alerts) are WhatsApp-only in this version.

## Pending / Placeholders
- goatsliders.com custom domain not yet connected
- SEO meta tags not yet added

## Backlog
- P1: SEO setup (meta, OG tags, sitemap) for goatsliders.com
- P1: Custom domain connection
- P2: Delivery app links (Swiggy/Zomato) when live

# Dew Studio — lightweight storefront demo

An original, responsive skincare storefront inspired by the broad visual direction of minimalist beauty ecommerce. It does not copy rhode's proprietary assets, branding, or source code.

## Included
- `index.html` — semantic landing page, metadata, basic WebSite JSON-LD
- `styles.css` — responsive layout and styling
- `app.js` — small vanilla JavaScript for mobile navigation, demo cart, and newsletter feedback

## Run locally
Open `index.html` in a browser. No build step, package manager, framework, or server is required.

## Performance choices
- No React/Vue, carousel libraries, animation frameworks, analytics, or chat widgets.
- Main hero image is preloaded and uses `fetchpriority="high"`.
- Below-the-fold images use native lazy loading and async decoding.
- Explicit image dimensions help reduce layout shift.
- Reduced-motion preferences are respected.

## Before production
1. Replace demo `example.com` canonical and structured-data URLs with your real domain.
2. Use images you own or have licensed. The sample images are remote Unsplash URLs and require internet access.
3. Connect product data, inventory, customer accounts, and checkout to Shopify or another commerce backend. The cart here is client-side demo state and does not place real orders.
4. Connect the newsletter form to your email platform.
5. If deploying to Shopify, convert the page into Liquid templates/sections and use Shopify's cart endpoints rather than this demo cart.
6. Re-test mobile and desktop with PageSpeed Insights and verify real-user Core Web Vitals after launch.

# Eldercare ChefHub — MVP Website (v1.0)

A static HTML/CSS/JS site. It needs no backend or database. Open `index.html` in any browser to run it.

## Files
| Path | Purpose |
|---|---|
| `index.html` | Homepage: hero, filter bar, features, institute ad strip, about, who we serve, 3 tiers, horizontal Top 10 chef scroller, dietitian ad strip, vetting & escrow, how it works, chef signup form (links to the For Chefs page), footer |
| `chefs.html` | Our Chefs page: full roster with search, area/diet/tier/budget filters, tier tabs, sorting and profile pop-ups (link straight to one with `chefs.html#c12`) |
| `for-chefs.html` | For Chefs page: chef journey, fees, live Top 10 weekly auction (countdown, leaderboard, bid form), review portfolio preview & unlock, earnings calculator, FAQs |
| `book.html` | 4-step booking: care need & area, then schedule & duration, then chef selection, then escrow checkout and a simulated escrow release |
| `css/style.css` | All styling, including Urdu RTL and mobile breakpoints |
| `js/data.js` | **Edit here**: WhatsApp number, subscription prices, escrow %, chef fees, areas, diets, tiers, simulated chef roster, Urdu strings |
| `js/common.js` | Logo, header, footer, EN/اردو toggle, shared chef card & profile pop-up, click tracking |
| `js/home.js` | Homepage filtering, chef cards, profiles, chef application |
| `js/forchefs.js` | For Chefs page: fees, auction, portfolio, earnings |
| `js/chefs.js` | Our Chefs page filtering and sorting |
| `assets/logo-header.png`, `assets/logo-full.png` | Final logo: horizontal (header/footer) and full stacked version with tagline |
| `assets/favicon.png`, `assets/apple-touch-icon.png`, `assets/og-image.jpg` | Browser-tab icon, phone home-screen icon, link-preview image |
| `js/book.js` | Booking flow and escrow simulation |
| `assets/img/` | Placeholder photos cropped from the layout mockup. Replace with real photos using the same file names |

## Before the demo
1. WhatsApp support is set to 0314 6552596 (`CONFIG.whatsapp` in `js/data.js`).
2. Swap the placeholder images in `assets/img/` for higher-resolution photos.
3. **Click-through data:** every CTA, WhatsApp, ad and booking click is pushed to `window.dataLayer`. Paste a Google Tag Manager / GA4 snippet into the `<head>` of both pages to collect live data from `eldercarechefhub.pk`. To see local counts in the current browser, add `?stats` to the URL.

## Deploy to eldercarechefhub.pk
Upload the whole folder to any static host (Netlify, Vercel, GitHub Pages or cPanel `public_html`) and point the domain's DNS at it.

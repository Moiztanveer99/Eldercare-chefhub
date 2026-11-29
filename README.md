# Eldercare ChefHub — MVP Website (v1.0)

A static HTML/CSS/JS site. It needs no backend or database. Open `index.html` in any browser to run it.

## Files
| Path | Purpose |
|---|---|
| `index.html` | Homepage: hero, filter bar, features, institute ad strip, about, who we serve, 3 tiers, Top 10 chefs grid with subscription gate, dietitian ad strip, vetting & escrow, how it works, For Chefs (registration, vetting fee, Top 10 auction, portfolio unlock), footer |
| `book.html` | 4-step booking: care need & area, then schedule & duration, then chef selection & subscription gate, then escrow checkout and a simulated escrow release |
| `css/style.css` | All styling, including Urdu RTL and mobile breakpoints |
| `js/data.js` | **Edit here**: WhatsApp number, subscription prices, escrow %, chef fees, areas, diets, tiers, simulated chef roster, Urdu strings |
| `js/common.js` | Header, footer, EN/اردو toggle, subscription modal, click tracking |
| `js/home.js` | Homepage filtering, chef cards, profiles, chef application |
| `js/book.js` | Booking flow and escrow simulation |
| `assets/img/` | Placeholder photos cropped from the layout mockup. Replace with real photos using the same file names |

## Before the demo
1. Set `CONFIG.whatsapp` in `js/data.js` to the real support number (digits only, e.g. `923001234567`).
2. Swap the placeholder images in `assets/img/` for higher-resolution photos.
3. **Click-through data:** every CTA, WhatsApp, ad and booking click is pushed to `window.dataLayer`. Paste a Google Tag Manager / GA4 snippet into the `<head>` of both pages to collect live data from `eldercarechefhub.pk`. To see local counts in the current browser, add `?stats` to the URL.
4. **To reset the demo** (re-lock profiles), run `localStorage.clear()` in the browser console.

## Deploy to eldercarechefhub.pk
Upload the whole folder to any static host (Netlify, Vercel, GitHub Pages or cPanel `public_html`) and point the domain's DNS at it.

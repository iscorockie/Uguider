# Uguider 🦒 — Plan your Uganda adventure

Uguider is a travel planning web tool for tourists in Uganda.

## Features
- **Tour sites** — 13 destinations (Bwindi, Murchison Falls, Lake Bunyonyi, Jinja, Rwenzori…) with fees, best season & distance
- **Hotels & lodges** — 13 stays with nightly rates, ratings & perks
- **Clubs & bars** — 9 venues with hours, vibe & music
- **Events** — 2026 festivals, regattas & celebrations
- **Interactive map** of Uganda with clickable pins & layer toggles
- **Trip planner** — day-by-day itineraries with budget estimates, copy & save
- **Hire pros** — tour guides & photographers with availability by date & time slot, booking requests
- **USD ⇄ UGX** currency toggle · **shareable deep links** · saved favourites
- **About & Join** — partnership, investment, donation, work-with-us and volunteer requests route straight to WhatsApp

## Founder & Developer
**Ronald Isiko** — Kampala, Uganda

## Structure
```
index.html        markup only
css/styles.css    all styles (glassmorphism, responsive)
js/data.js        sites, stays, clubs, events, people, photos
js/scenes.js      inline SVG scene art (photo fallback)
js/core.js        state, helpers, storage, favourites, currency, toasts, modal
js/cards.js       card builders + list renderers
js/map.js         interactive SVG map of Uganda
js/hire.js        availability engine, bookings, pro calendar
js/details.js     detail modals + share links
js/about.js       About page + join-the-team WhatsApp form
js/plan.js        trip planner (auto-generating itineraries)
js/search.js      global search
js/nav.js         hash routing + deep links
js/init.js        wiring & boot
images/           46 optimized real photos
```

## Run it
Open `index.html` in a browser, or serve the folder:
```
python3 -m http.server 8080
```

## Notes
Static single-page app (HTML/CSS/JS, no build step). Listings, prices, events and availability are sample data for the demo.

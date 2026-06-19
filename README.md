# StayEase — Hotel Booking Platform Clone

A Booking.com-inspired hotel booking web app built with **React + Vite + Tailwind CSS**.

---

## Tech Stack

- **Vite** — build tool & dev server
- **React 18+** — UI library
- **Tailwind CSS v4** — styling & responsive design
- **React Router DOM** — multi-page navigation

---

## Folder Structure

```
src/
├── components/
│   ├── Header.jsx          # Sticky nav with hamburger for mobile
│   ├── Footer.jsx          # 5-column footer
│   ├── Hero.jsx            # Blue hero banner + search bar
│   ├── SearchBar.jsx       # Destination / dates / guests form
│   ├── PropertyCard.jsx    # Reusable card used on all listing pages
│   ├── WhyUs.jsx           # 4-reason info strip
│   ├── PropertyTypeTabs.jsx # Hotel / Apartments / Resorts / Villas tabs
│   ├── TrendingDestinations.jsx # 6-city image grid
│   └── DealsSection.jsx    # Genius deals banner
├── pages/
│   ├── Home.jsx            # / — Full home page
│   ├── Search.jsx          # /search — Filtered & sortable results
│   ├── PropertyDetails.jsx # /property/:id — Gallery, rooms, booking widget
│   ├── Login.jsx           # /login — Sign in form (UI only)
│   └── Signup.jsx          # /signup — Register form (UI only)
├── data/
│   └── properties.json     # 8 mock property listings
├── App.jsx                 # Routes
└── main.jsx                # Entry point + BrowserRouter
```

---

## Routing Map

```
/                   → Home
/search             → Search Results (filters + sort)
/property/:id       → Property Details
/login              → Sign In (UI only)
/signup             → Register (UI only)
```

---

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Build

```bash
npm run build
```

## Deploy (Vercel)

1. Push to GitHub
2. Import repo on [vercel.com](https://vercel.com)
3. Framework preset: **Vite** — deploy ✅

---

## Color Palette

| Token | Value |
|---|---|
| Primary navy | `#003580` |
| Accent yellow | `#febb02` |
| Font | Inter (Google Fonts) |

---

Images sourced from [Unsplash](https://unsplash.com) (free to use).

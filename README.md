# WeatherWise AI

A premium weather web application with smart assistants, animated mascots, and real-time forecasts powered by the [Open-Meteo API](https://open-meteo.com).

## Features

- **Geolocation & global search** — Detect your location or search any city worldwide
- **Complete forecasts** — Current conditions, hourly (24h), and 7-day outlook
- **Smart Clothes Drying Assistant** — Best drying windows and duration estimates
- **Self Care Assistant** — Hydration, skincare, rain safety, and health tips
- **Outfit Recommendation Engine** — Weather-aware clothing suggestions
- **AQI Dashboard** — Air quality index with pollutant breakdown
- **Weather Mascots** — Animated sun, cloud, rain, storm, and moon characters
- **Dynamic backgrounds** — Rain, sunshine, clouds, stars, and lightning effects
- **Premium UI** — Glassmorphism, gradients, Framer Motion & GSAP animations

## Tech Stack

- React 19 + Vite
- Tailwind CSS 4
- Framer Motion
- GSAP
- Lucide React icons
- Open-Meteo API (weather, geocoding, air quality)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── api/           # Open-Meteo API clients
├── components/
│   ├── assistants/  # Drying, self-care, outfit
│   ├── background/  # Dynamic weather backgrounds
│   ├── dashboard/   # AQI dashboard
│   ├── layout/      # Header, search
│   ├── mascots/     # Animated weather characters
│   ├── ui/          # Shared UI primitives
│   └── weather/     # Forecast components
├── hooks/         # Geolocation, weather, debounce
└── utils/         # Recommendation engines & helpers
```

## License

MIT

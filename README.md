# Price Compare - RapidAPI Integration (Anslation)

This project demonstrates a React + Vite frontend that integrates with a RapidAPI product/price search API.
It ships with a safe fallback (mock data) so it works without keys, and is ready to use a real RapidAPI endpoint.

## How to run
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in your RapidAPI credentials:
   ```env
   VITE_RAPIDAPI_KEY=your_key_here
   VITE_RAPIDAPI_HOST=api_host_from_rapidapi
   ```
3. Start dev server:
   ```bash
   npm run dev
   ```
4. Open http://localhost:5173

## Notes - Choosing an API on RapidAPI
- Go to https://rapidapi.com/ and search for "price", "product search", or "amazon". Many providers exist.
- Pick one with a free tier (check pricing & quota).
- Subscribe and copy the `X-RapidAPI-Key` and `X-RapidAPI-Host` values into `.env`.

## Files of interest
- `src/services/rapidApi.js` → where the RapidAPI call is made. It uses `import.meta.env.VITE_RAPIDAPI_KEY` and `VITE_RAPIDAPI_HOST`.
- `src/App.jsx` → main app wiring the search and results.
- `src/components/SearchBar.jsx`, `ProductComparison.jsx`, `ProductCard.jsx` → UI components.

## What to include in your Anslation submission
- Full Name:
- Email ID:
- Phone Number:
- Task Name: Price Compare
- GitHub: <push this repo>
- Demo: <Netlify/Vercel link or video>

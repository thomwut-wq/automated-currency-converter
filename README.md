# Automated Currency Converter

A clean single-page currency converter built with **React + Vite + Tailwind CSS**.

Select a base currency and a target currency, enter an amount, and see the
converted result instantly. A **Swap** button flips the two currencies.

## Features

- Live exchange rates from the free, key-less [open.er-api.com](https://open.er-api.com) API.
- Automatic fallback to bundled offline sample rates when the API is
  unavailable (network error, rate limit, or malformed response) — the app
  never breaks.
- Loading and error states handled gracefully.
- Responsive, accessible UI.

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm test         # run the Vitest test suite
npm run build    # production build into dist/
```

## Project layout

- `src/lib/currency.js` — conversion logic, rate fetching, and mock fallback.
- `src/App.jsx` — the converter UI.
- `src/__tests__/` — Vitest unit and component tests.

# FinSight — Finance Blog Demo

This is a clean, responsive static demo of a finance blog with articles, market snapshots, and small tools.

Quick start

1. Open the site directly by double-clicking `index.html` in the `finance-blog` folder.
2. Or run a simple static server (recommended for local development):

```bash
# using npx live-server
npx live-server . --port=3000

# or using serve
npx http-server -c-1 -p 3000
```

What's included

- `index.html` — Main landing page
- `styles.css` — Styles and layout
- `script.js` — Tiny interactions

Next steps

- Add a simple CMS (Netlify CMS / Netlify + Markdown) or convert to Next.js for dynamic content.
- Hook real market data APIs for live snapshots.

Next.js conversion

1. A Next.js demo was added at `next-app/` with posts, routing and a market snapshot component. To run:

```bash
cd next-app
npm install
npm run dev
```

2. Market API: the Next.js app will try to use `FMP_API_KEY` or `FINNHUB_API_KEY` environment variables to fetch real quotes. If not set it falls back to demo data.

3. Deployment: `next-app/vercel.json` and `next-app/netlify.toml` are included for easy deploy on Vercel or Netlify. For Vercel, you can `vercel` from that folder. For Netlify, configure environment variables and use the provided `netlify.toml`.


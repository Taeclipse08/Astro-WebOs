# Astro WebOS

Astro WebOS is a React + Vite space-themed companion website. The chat assistant uses an OpenAI API endpoint hosted in a Cloudflare Worker; the OpenAI API key stays on the server and is never bundled into the site.

## Run locally

1. Copy `.env.example` to `.env.local`.
2. Set `VITE_ASTRO_API_URL` in `.env.local` to your deployed Worker endpoint, for example `https://astro-webos-ai.<your-account>.workers.dev/api/chat`.
3. Install dependencies with `npm ci`, then run `npm run dev`.

The Worker must allow the local Vite origin (`http://localhost:5173` or `http://127.0.0.1:5173`).

## Set up the AI endpoint

You need a Cloudflare account and an OpenAI API key with API billing enabled. Do not put the key in frontend code, `.env.local`, GitHub Pages variables, or any committed file.

From the project directory:

```powershell
npx wrangler login
npx wrangler deploy
npx wrangler secret put OPENAI_API_KEY
```

Paste the OpenAI key only into Wrangler's secure prompt. The first deploy creates the Worker; adding the secret publishes it with the key. The Worker reads it as a secret and calls the OpenAI Responses API. To change the model, set the `OPENAI_MODEL` Worker variable in Cloudflare.

## Connect GitHub Pages

After deployment, the Worker URL is usually `https://astro-webos-ai.<your-account>.workers.dev`. Add `/api/chat` to it. Then:

- For local development, set `VITE_ASTRO_API_URL` to that full URL in `.env.local`.
- In the GitHub repository, add an Actions variable named `ASTRO_API_URL` with the same full URL. The Pages workflow injects it at build time.

The Worker CORS allowlist is configured in `wrangler.toml`. Update `ALLOWED_ORIGINS` if the site is served from a different domain. Before making a paid AI endpoint public, configure Cloudflare rate limiting for the Worker and set an appropriate usage budget in OpenAI.

Chat messages are sent to OpenAI to generate replies. Avoid entering sensitive personal information.

## Checks

Run `npm run check` to lint, type-check, and build the site.

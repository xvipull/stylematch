# Deployment

## Local frontend

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local`.
3. Run `npm run dev`.

Without `INFERENCE_API_URL`, the app returns the included demo catalog. To enable actual visual search, deploy the Python service in `ml/` to a host that supports model weights and set `INFERENCE_API_URL` in both `.env.local` and Vercel's Environment Variables.

## Vercel

Push this repository to GitHub, import it in Vercel, retain the detected Next.js settings, add `INFERENCE_API_URL`, then deploy. Catalog media and embeddings belong in object storage or the inference deployment, never in Vercel's ephemeral filesystem.

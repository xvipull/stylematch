# StyleMatch - Visual Product Search

StyleMatch is a visual product discovery experience. Upload a product image to find visually similar pieces from a catalog.

The Next.js interface and secure proxy route deploy to Vercel. CLIP-based image inference runs as a separate FastAPI service, configured with `INFERENCE_API_URL`.

## Stack
Next.js, TypeScript, CSS, Vercel, Python/FastAPI, and OpenCLIP (ViT-B-32).

See [DEPLOYMENT.md](DEPLOYMENT.md) for local and production setup.

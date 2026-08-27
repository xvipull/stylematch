# StyleMatch - Visual Product Search

StyleMatch is a visual product discovery experience. Upload a product image to find visually similar pieces from a catalog.

**Live demo:** https://stylematch-kzbu6owa6-rio-4c43.vercel.app

## What it does

The browser sends a selected JPEG, PNG, or WebP image to an internal Next.js route. That route validates the file, then securely proxies it to a separately hosted CLIP service. The service embeds the query with OpenCLIP ViT-B-32, compares it to normalized catalog embeddings, and returns the closest matches.

## Stack

Next.js, TypeScript, CSS, Vercel, Python/FastAPI, OpenCLIP (ViT-B-32), and NumPy.

## Architecture

```text
Browser -> Next.js /api/search (Vercel) -> FastAPI /search (external host)
                                           -> CLIP + catalog embeddings
```

The demo catalog is used when `INFERENCE_API_URL` is unset, letting the UI be previewed without a model service.

## Local setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Set `INFERENCE_API_URL` to use actual image similarity inference. See [DEPLOYMENT.md](DEPLOYMENT.md) for the full Vercel and inference-service setup.

## Catalog embeddings

The inference deployment owns catalog images and generated vectors. From `ml/`, run `python embed_catalog.py --images-dir /path/to/images`; it writes a gitignored `catalog_embeddings.npz` for the FastAPI service.

## Limitations and privacy

This small catalog is for demonstration. Match scores represent visual similarity, not product identity, price, availability, or endorsement. Uploaded images are kept only in request memory; neither the Vercel route nor this app stores them. Production catalog media and embeddings belong in object storage or the inference deployment, not Vercel's ephemeral filesystem.

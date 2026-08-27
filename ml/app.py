"""Separately deployed CLIP similarity API; run with: uvicorn app:app --host 0.0.0.0 --port 8000."""
import io, json, os
from pathlib import Path
import numpy as np
import open_clip, torch
from fastapi import FastAPI, File, HTTPException, UploadFile
from PIL import Image, UnidentifiedImageError

app = FastAPI(title="StyleMatch inference")
MAX_UPLOAD_BYTES = 5 * 1024 * 1024
model, _, preprocess = open_clip.create_model_and_transforms("ViT-B-32", pretrained="laion2b_s34b_b79k")
model.eval()
archive_path = Path(os.getenv("CATALOG_EMBEDDINGS_PATH", "catalog_embeddings.npz"))
if not archive_path.exists():
    raise RuntimeError("Catalog embeddings are missing. Run embed_catalog.py before starting the service.")
archive = np.load(archive_path)
embeddings, catalog = archive["embeddings"], json.loads(str(archive["catalog"]))

@app.post("/search")
async def search(image: UploadFile = File(...), limit: int = 12):
    if image.content_type not in {"image/jpeg", "image/png", "image/webp"}:
        raise HTTPException(415, "Upload a JPEG, PNG, or WebP image.")
    payload = await image.read(MAX_UPLOAD_BYTES + 1)
    if len(payload) > MAX_UPLOAD_BYTES:
        raise HTTPException(413, "Image must be 5 MB or smaller.")
    try:
        query = Image.open(io.BytesIO(payload)).convert("RGB")
    except UnidentifiedImageError:
        raise HTTPException(400, "The uploaded image could not be read.")
    with torch.no_grad():
        vector = model.encode_image(preprocess(query).unsqueeze(0))
        vector = torch.nn.functional.normalize(vector, dim=-1).cpu().numpy()[0]
    scores = embeddings @ vector
    ranked = np.argsort(scores)[::-1][:max(1, min(limit, 24))]
    return {"matches": [{**catalog[i], "score": round(float(scores[i]), 4)} for i in ranked]}

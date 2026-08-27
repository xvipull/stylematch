"""Build normalized CLIP embeddings for a catalog owned by the inference service.

Usage: python embed_catalog.py --catalog catalog.json --images-dir /path/to/catalog-images
The generated catalog_embeddings.npz is intentionally gitignored. Upload it with
the service or place it in object storage; do not put it in a Vercel function.
"""
import argparse, json
from pathlib import Path
import numpy as np
import open_clip, torch
from PIL import Image

parser = argparse.ArgumentParser()
parser.add_argument("--catalog", default="catalog.json")
parser.add_argument("--images-dir", required=True)
parser.add_argument("--output", default="catalog_embeddings.npz")
args = parser.parse_args()

model, _, preprocess = open_clip.create_model_and_transforms("ViT-B-32", pretrained="laion2b_s34b_b79k")
model.eval()
items = json.loads(Path(args.catalog).read_text())
vectors = []
with torch.no_grad():
    for item in items:
        image = Image.open(Path(args.images_dir) / item["imageFile"]).convert("RGB")
        vector = model.encode_image(preprocess(image).unsqueeze(0))
        vectors.append(torch.nn.functional.normalize(vector, dim=-1).cpu().numpy()[0])
np.savez_compressed(args.output, embeddings=np.array(vectors), catalog=json.dumps(items))
print(f"Wrote {len(items)} normalized embeddings to {args.output}")

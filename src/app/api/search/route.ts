import { InferenceError, searchCatalog } from "@/lib/inference";
export const runtime = "nodejs";
const maxSize = 5 * 1024 * 1024;
export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const image = form.get("image");
    if (!(image instanceof File)) return Response.json({ error: "Choose an image to search." }, { status: 400 });
    if (!["image/jpeg", "image/png", "image/webp"].includes(image.type)) return Response.json({ error: "Upload a JPEG, PNG, or WebP image." }, { status: 415 });
    if (image.size === 0 || image.size > maxSize) return Response.json({ error: "Images must be between 1 byte and 5 MB." }, { status: 413 });
    return Response.json(await searchCatalog(image));
  } catch (error) {
    if (error instanceof InferenceError) return Response.json({ error: error.message }, { status: error.status });
    return Response.json({ error: "We couldn't process that image. Please try another one." }, { status: 500 });
  }
}

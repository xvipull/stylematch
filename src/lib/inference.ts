import { catalog, type Product } from "@/lib/catalog";

export class InferenceError extends Error { constructor(message: string, public status = 502) { super(message); } }
type InferenceResponse = { matches: Array<Product & { score: number }> };
export async function searchCatalog(file: File): Promise<InferenceResponse> {
  const url = process.env.INFERENCE_API_URL;
  if (!url) return { matches: catalog.map((item, index) => ({ ...item, score: 0.94 - index * 0.055 })) };
  const form = new FormData(); form.set("image", file);
  let response: Response;
  try { response = await fetch(new URL("/search", url), { method: "POST", body: form, signal: AbortSignal.timeout(15_000) }); }
  catch { throw new InferenceError("Visual search is temporarily unavailable. Please try again shortly.", 503); }
  if (!response.ok) throw new InferenceError("The visual search service could not process that image.", response.status);
  const data: unknown = await response.json();
  if (!data || typeof data !== "object" || !Array.isArray((data as { matches?: unknown }).matches)) throw new InferenceError("The search service returned an unexpected response.");
  return data as InferenceResponse;
}

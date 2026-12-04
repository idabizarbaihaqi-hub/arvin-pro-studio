import {
  PaymentRequiredError,
  RateLimitError,
  editImage,
  generateImage,
} from "@lovable.dev/ai-gateway";

const MODEL = "openai/gpt-image-2.5-sunburst";

export const REALISM_RULES =
  "Candid photo taken with an ordinary smartphone camera (like an iPhone or Android main lens), natural available light, " +
  "true-to-life colors, realistic skin texture with pores, fine hairs and small imperfections, slight natural noise, " +
  "natural depth of field, everyday unposed feel. It must look like a real unedited photograph, not AI art: " +
  "no plastic skin, no airbrushing, no over-sharpening, no HDR glow, no cinematic color grading, no illustration look.";

export type ImageSize = "1024x1024" | "1024x1536" | "1536x1024";

function firstImage(data: Array<{ b64_json?: string }> | undefined): string {
  const b64 = data?.[0]?.b64_json;
  if (b64 === undefined) {
    throw new Error("Gambar tidak diterima dari model.");
  }
  return `data:image/jpeg;base64,${b64}`;
}

export async function createImage(prompt: string, size: ImageSize): Promise<string> {
  const res = await generateImage({
    model: MODEL,
    prompt,
    size,
    quality: "high",
    output_format: "jpeg",
    n: 1,
  });
  return firstImage(res.data);
}

export async function transformImage(
  image: Blob,
  prompt: string,
  size: ImageSize,
): Promise<string> {
  const res = await editImage({
    model: MODEL,
    image,
    prompt,
    size,
    quality: "high",
    output_format: "jpeg",
    n: 1,
  });
  return firstImage(res.data);
}

export type ImageResult = { url: string; error: null } | { url: null; error: string };

export async function safely(job: () => Promise<string>): Promise<ImageResult> {
  try {
    return { url: await job(), error: null };
  } catch (error) {
    if (error instanceof PaymentRequiredError) {
      return { url: null, error: "Kredit AI habis. Isi ulang kredit workspace lalu coba lagi." };
    }
    if (error instanceof RateLimitError) {
      return { url: null, error: "Terlalu banyak permintaan. Tunggu sebentar lalu coba lagi." };
    }
    return { url: null, error: "Foto gagal dibuat. Coba lagi." };
  }
}

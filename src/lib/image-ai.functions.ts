import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { REALISM_RULES, createImage, safely, transformImage } from "./image-ai.server";

const sizeSchema = z.union([
  z.literal("1024x1024"),
  z.literal("1024x1536"),
  z.literal("1536x1024"),
]);

const VARIATIONS = [
  "Person 1: a unique face, casual everyday outfit, relaxed standing pose.",
  "Person 2: a clearly different face and hairstyle, smart-casual outfit, walking mid-step pose.",
  "Person 3: a different face and age look, sporty outfit, sitting pose.",
  "Person 4: a different face and skin tone nuance, formal outfit, leaning pose, three-quarter angle.",
  "Person 5: a different face, streetwear outfit, candid laughing moment, side angle.",
  "Person 6: a different face, traditional or seasonal outfit, close-up half-body pose looking slightly away.",
];

const textSchema = z.object({
  prompt: z.string().min(3).max(1000),
  variant: z.number().int().min(0).max(5),
  size: sizeSchema,
});

const editSchema = z
  .instanceof(FormData)
  .transform((fd) => ({ prompt: fd.get("prompt"), size: fd.get("size"), file: fd.get("image") }))
  .pipe(
    z.object({
      prompt: z.string().min(3).max(1000),
      size: sizeSchema,
      file: z.instanceof(File),
    }),
  );

export const generateTextImage = createServerFn({ method: "POST" })
  .validator(textSchema)
  .handler(({ data }) => {
    const variation = VARIATIONS[data.variant] ?? "";
    const prompt = `${data.prompt}\n\nIf the scene contains a person, use this variation (each of six photos shows a different person, outfit and pose): ${variation}\n\n${REALISM_RULES}`;
    return safely(() => createImage(prompt, data.size));
  });

export const generateImageToImage = createServerFn({ method: "POST" })
  .validator(editSchema)
  .handler(({ data }) => {
    const prompt =
      `Edit this photo of a real person. Instruction: ${data.prompt}\n\n` +
      "Keep the person's identity 100% identical to the reference: exact same face, facial structure, eyes, nose, lips, " +
      "skin tone, hairline, age, body shape, height proportions and posture. Change only what the instruction asks " +
      "(such as clothing, background or atmosphere), and match lighting on the person to the new scene naturally.\n\n" +
      REALISM_RULES;
    return safely(() => transformImage(data.file, prompt, data.size));
  });

export type ImageRatio = "1024x1536" | "1024x1024" | "1536x1024";
export const RATIOS: Array<{ id: ImageRatio; label: string; hint: string }> = [
  { id: "1024x1536", label: "2:3", hint: "Potret" },
  { id: "1024x1024", label: "1:1", hint: "Kotak" },
  { id: "1536x1024", label: "3:2", hint: "Lanskap" },
];

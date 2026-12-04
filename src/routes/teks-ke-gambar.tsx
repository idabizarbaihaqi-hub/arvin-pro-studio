import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Lightbulb, Pencil, SlidersHorizontal, Sparkles } from "lucide-react";
import { useState } from "react";
import type { ReactElement } from "react";
import { RatioPicker } from "@/components/arvin/options";
import { ResultGrid } from "@/components/arvin/result-grid";
import type { Slot } from "@/components/arvin/result-grid";
import { PageHeader, PhoneShell } from "@/components/arvin/shell";
import { generateTextImage } from "@/lib/image-ai.functions";
import type { ImageRatio } from "@/lib/ratio";

function toSlot(r: { url: string; error: null } | { url: null; error: string }): Slot {
  return r.url === null ? { status: "error", message: r.error } : { status: "done", url: r.url };
}

export const Route = createFileRoute("/teks-ke-gambar")({
  head: () => ({
    meta: [
      { title: "Teks To Image — ARVIN PRO" },
      {
        name: "description",
        content:
          "Tulis deskripsi, dapatkan 6 foto ultra realistis dengan wajah, pakaian dan pose berbeda.",
      },
      { property: "og:title", content: "Teks To Image — ARVIN PRO" },
      {
        property: "og:description",
        content: "6 foto ultra realistis sekaligus dari satu deskripsi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TextToImage,
});

const EXAMPLE =
  "Foto seorang pria karismatik berdiri di depan pemandangan gunung saat matahari terbenam, memakai hoodie hitam";

function TextToImage(): ReactElement {
  const run = useServerFn(generateTextImage);
  const [prompt, setPrompt] = useState("");
  const [ratio, setRatio] = useState<ImageRatio>("1024x1536");
  const [slots, setSlots] = useState<Array<Slot>>([]);
  const busy = slots.some((s) => s.status === "loading");

  const start = (): void => {
    if (prompt.trim().length < 3) {
      return;
    }
    setSlots(Array.from({ length: 6 }, (): Slot => ({ status: "loading" })));
    for (let i = 0; i < 6; i++) {
      run({ data: { prompt: prompt.trim(), variant: i, size: ratio } })
        .then((r) => {
          setSlots((prev) => prev.map((s, j) => (j === i ? toSlot(r) : s)));
          return null;
        })
        .catch(() => {
          setSlots((prev) =>
            prev.map((s, j) =>
              j === i ? { status: "error", message: "Foto ini gagal dibuat. Coba lagi." } : s,
            ),
          );
        });
    }
  };

  return (
    <PhoneShell>
      <PageHeader title="Teks To Image" />
      <div className="space-y-6 px-4">
        <section className="rounded-3xl bg-card p-4 shadow-soft">
          <div className="mb-3 grid grid-cols-[minmax(0,1fr)_auto] items-center">
            <h2 className="flex items-center gap-2 font-bold">
              <Pencil className="size-5 text-primary" /> Deskripsi Gambar
            </h2>
            <button
              type="button"
              onClick={() => {
                setPrompt(EXAMPLE);
              }}
              className="flex items-center gap-1 text-sm font-semibold text-primary"
            >
              <Lightbulb className="size-4" /> Contoh
            </button>
          </div>
          <label htmlFor="prompt" className="sr-only">
            Deskripsi gambar
          </label>
          <textarea
            id="prompt"
            value={prompt}
            maxLength={500}
            onChange={(e) => {
              setPrompt(e.target.value);
            }}
            rows={4}
            placeholder="Tulis foto seperti apa yang kamu mau…"
            className="w-full resize-none rounded-2xl border border-input bg-background p-3 text-sm outline-hidden focus:border-primary"
          />
          <p className="text-right text-xs text-muted-foreground">{prompt.length}/500</p>
        </section>

        <section>
          <h2 className="mb-3 flex items-center gap-2 font-bold">
            <SlidersHorizontal className="size-5 text-primary" /> Rasio Foto
          </h2>
          <RatioPicker value={ratio} onChange={setRatio} />
        </section>

        <button
          type="button"
          disabled={busy || prompt.trim().length < 3}
          onClick={start}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-brand py-4 text-lg font-bold text-primary-foreground shadow-glow disabled:opacity-60"
        >
          <Sparkles className="size-6" /> {busy ? "Sedang Membuat…" : "Generate 6 Foto"}
        </button>

        {slots.length > 0 && (
          <section id="hasil">
            <h2 className="mb-3 font-bold">Pilih Foto Terbaik</h2>
            <ResultGrid slots={slots} prefix="arvin-pro" />
          </section>
        )}
      </div>
    </PhoneShell>
  );
}

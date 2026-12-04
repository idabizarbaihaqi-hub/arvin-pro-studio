import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ImageUp, Pencil, SlidersHorizontal, Sparkles } from "lucide-react";
import { useState } from "react";
import type { ReactElement } from "react";
import { RatioPicker } from "@/components/arvin/options";
import { ResultGrid } from "@/components/arvin/result-grid";
import type { Slot } from "@/components/arvin/result-grid";
import { PageHeader, PhoneShell } from "@/components/arvin/shell";
import { generateImageToImage } from "@/lib/image-ai.functions";
import type { ImageRatio } from "@/lib/ratio";

export const Route = createFileRoute("/gambar-ke-gambar")({
  head: () => ({
    meta: [
      { title: "Image To Image — ARVIN PRO" },
      {
        name: "description",
        content: "Ganti pakaian dan suasana fotomu, wajah dan postur tetap sama seperti aslinya.",
      },
      { property: "og:title", content: "Image To Image — ARVIN PRO" },
      { property: "og:description", content: "Ubah fotomu dengan wajah tetap 100% mirip." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ImageToImage,
});

function ImageToImage(): ReactElement {
  const run = useServerFn(generateImageToImage);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [prompt, setPrompt] = useState("");
  const [ratio, setRatio] = useState<ImageRatio>("1024x1536");
  const [slots, setSlots] = useState<Array<Slot>>([]);
  const busy = slots.some((s) => s.status === "loading");
  const ready = file !== null && prompt.trim().length >= 3;

  const pick = (f: File | undefined): void => {
    if (f === undefined) {
      return;
    }
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const start = (): void => {
    if (file === null) {
      return;
    }
    const fd = new FormData();
    fd.append("image", file);
    fd.append("prompt", prompt.trim());
    fd.append("size", ratio);
    setSlots([{ status: "loading" }]);
    run({ data: fd })
      .then((r) => {
        setSlots([
          r.url === null ? { status: "error", message: r.error } : { status: "done", url: r.url },
        ]);
        return null;
      })
      .catch(() => {
        setSlots([{ status: "error", message: "Foto gagal dibuat. Coba lagi." }]);
      });
  };

  return (
    <PhoneShell>
      <PageHeader title="Image To Image" />
      <div className="space-y-6 px-4">
        <section className="rounded-3xl bg-card p-4 shadow-soft">
          <h2 className="mb-3 flex items-center gap-2 font-bold">
            <ImageUp className="size-5 text-accent" /> Foto Referensi
          </h2>
          <label className="flex aspect-[4/3] cursor-pointer flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl border-2 border-dashed border-input bg-background text-sm text-muted-foreground">
            {preview === null ? (
              <>
                <ImageUp className="size-10 text-primary" />
                Ketuk untuk pilih foto dari galeri
              </>
            ) : (
              <img src={preview} alt="Foto referensi" className="h-full w-full object-contain" />
            )}
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="sr-only"
              aria-label="Unggah foto referensi"
              onChange={(e) => {
                pick(e.target.files?.[0]);
              }}
            />
          </label>
        </section>

        <section className="rounded-3xl bg-card p-4 shadow-soft">
          <h2 className="mb-3 flex items-center gap-2 font-bold">
            <Pencil className="size-5 text-primary" /> Perintah Perubahan
          </h2>
          <label htmlFor="edit-prompt" className="sr-only">
            Perintah perubahan
          </label>
          <textarea
            id="edit-prompt"
            value={prompt}
            maxLength={500}
            onChange={(e) => {
              setPrompt(e.target.value);
            }}
            rows={3}
            placeholder="Contoh: ganti pakaian jadi jas hitam formal, latar di lobi hotel mewah malam hari"
            className="w-full resize-none rounded-2xl border border-input bg-background p-3 text-sm outline-hidden focus:border-primary"
          />
          <p className="text-xs text-muted-foreground">
            Wajah dan postur tubuh akan dijaga sama seperti foto asli.
          </p>
        </section>

        <section>
          <h2 className="mb-3 flex items-center gap-2 font-bold">
            <SlidersHorizontal className="size-5 text-primary" /> Rasio Foto
          </h2>
          <RatioPicker value={ratio} onChange={setRatio} />
        </section>

        <button
          type="button"
          disabled={busy || !ready}
          onClick={start}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-pink-grad py-4 text-lg font-bold text-primary-foreground shadow-glow disabled:opacity-60"
        >
          <Sparkles className="size-6" /> {busy ? "Sedang Memproses…" : "Ubah Foto"}
        </button>

        {slots.length > 0 && (
          <section id="hasil">
            <h2 className="mb-3 font-bold">Hasil</h2>
            <ResultGrid slots={slots} prefix="arvin-pro-edit" />
          </section>
        )}
      </div>
    </PhoneShell>
  );
}

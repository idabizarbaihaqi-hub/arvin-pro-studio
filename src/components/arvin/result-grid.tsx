import { Download, Loader2, Maximize2 } from "lucide-react";
import { useState } from "react";
import type { ReactElement } from "react";
import { toast } from "sonner";
import { saveImageToDevice } from "@/lib/download";

export type Slot =
  { status: "loading" } | { status: "done"; url: string } | { status: "error"; message: string };

export function ResultGrid({
  slots,
  prefix,
}: {
  slots: Array<Slot>;
  prefix: string;
}): ReactElement {
  const [open, setOpen] = useState<string | null>(null);
  const save = (url: string, i: number): void => {
    saveImageToDevice(url, `${prefix}-${Date.now()}-${i + 1}.jpg`)
      .then(() => toast.success("Foto siap disimpan ke galeri"))
      .catch(() => toast.error("Gagal mengunduh foto"));
  };
  return (
    <>
      <div className={slots.length > 1 ? "grid grid-cols-2 gap-3" : "grid gap-3"}>
        {slots.map((s, i) => (
          <div
            key={i}
            className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-muted shadow-soft"
          >
            {s.status === "loading" && (
              <div className="flex h-full flex-col items-center justify-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="size-7 animate-spin text-primary" />
                Membuat foto {i + 1}…
              </div>
            )}
            {s.status === "error" && (
              <div className="flex h-full items-center justify-center p-3 text-center text-xs text-destructive">
                {s.message}
              </div>
            )}
            {s.status === "done" && (
              <>
                <img
                  src={s.url}
                  alt={`Hasil foto ${i + 1}`}
                  className="h-full w-full object-cover"
                />
                <div className="absolute top-2 right-2 flex gap-2">
                  <button
                    type="button"
                    aria-label={`Perbesar foto ${i + 1}`}
                    onClick={() => {
                      setOpen(s.url);
                    }}
                    className="flex size-9 items-center justify-center rounded-full bg-foreground/50 text-primary-foreground backdrop-blur-sm"
                  >
                    <Maximize2 className="size-4" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Unduh foto ${i + 1}`}
                    onClick={() => {
                      save(s.url, i);
                    }}
                    className="flex size-9 items-center justify-center rounded-full bg-foreground/50 text-primary-foreground backdrop-blur-sm"
                  >
                    <Download className="size-4" />
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
      {open !== null && (
        <button
          type="button"
          aria-label="Tutup"
          onClick={() => {
            setOpen(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/85 p-4"
        >
          <img src={open} alt="Foto diperbesar" className="max-h-full max-w-full rounded-2xl" />
        </button>
      )}
    </>
  );
}

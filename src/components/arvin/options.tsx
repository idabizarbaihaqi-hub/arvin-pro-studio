import type { ReactElement } from "react";
import type { ImageRatio } from "@/lib/ratio";
import { RATIOS } from "@/lib/ratio";

export function RatioPicker({
  value,
  onChange,
}: {
  value: ImageRatio;
  onChange: (r: ImageRatio) => void;
}): ReactElement {
  return (
    <div className="grid grid-cols-3 gap-3">
      {RATIOS.map((r) => (
        <button
          key={r.id}
          type="button"
          aria-pressed={value === r.id}
          onClick={() => {
            onChange(r.id);
          }}
          className="rounded-2xl border-2 border-transparent bg-card px-2 py-3 text-center shadow-soft aria-pressed:border-primary"
        >
          <span className="block text-xs text-muted-foreground">{r.hint}</span>
          <span className="block text-sm font-bold">{r.label}</span>
        </button>
      ))}
    </div>
  );
}

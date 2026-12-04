import type { ReactElement } from "react";

export function ArvinLogo(): ReactElement {
  return (
    <div className="flex items-center gap-2">
      <svg viewBox="0 0 64 64" className="size-16 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id="arvin-g" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="var(--primary)" />
            <stop offset="1" stopColor="var(--accent)" />
          </linearGradient>
        </defs>
        <path d="M6 56 30 6h8l18 50h-10l-5-13H22l-6 13z M26 35h13l-6-17z" fill="url(#arvin-g)" />
        <path d="M50 4l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="var(--accent)" />
      </svg>
      <div className="min-w-0">
        <p className="text-4xl leading-none font-extrabold tracking-tight">
          <span className="text-stage">ARVIN</span> <span className="text-brand">PRO</span>
        </p>
        <p className="mt-1 text-xs font-semibold text-stage">Ubah Ide Menjadi Karya Luar Biasa</p>
      </div>
    </div>
  );
}

import { Link } from "@tanstack/react-router";
import { Home, ImagePlus, Plus, Type } from "lucide-react";
import type { ReactElement, ReactNode } from "react";

export function PhoneShell({ children }: { children: ReactNode }): ReactElement {
  return (
    <div className="min-h-screen bg-stage sm:py-8">
      <div className="relative mx-auto min-h-screen max-w-md overflow-hidden bg-background pb-28 sm:min-h-[calc(100vh-4rem)] sm:rounded-[2.5rem] sm:shadow-2xl">
        {children}
        <BottomNav />
      </div>
    </div>
  );
}

const itemClass =
  "flex flex-col items-center gap-1 text-xs font-medium text-muted-foreground data-[status=active]:text-primary";

function BottomNav(): ReactElement {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 mx-auto max-w-md sm:bottom-8">
      <div className="relative mx-3 mb-3 grid grid-cols-5 items-end rounded-3xl bg-card px-2 pt-3 pb-2 shadow-soft">
        <Link to="/" className={itemClass} activeOptions={{ exact: true }}>
          <Home className="size-6" />
          Beranda
        </Link>
        <Link to="/teks-ke-gambar" className={itemClass}>
          <Type className="size-6" />
          Teks
        </Link>
        <div className="flex justify-center">
          <Link
            to="/teks-ke-gambar"
            aria-label="Buat gambar baru"
            className="-mt-10 flex size-16 items-center justify-center rounded-full bg-brand text-primary-foreground shadow-glow ring-4 ring-card"
          >
            <Plus className="size-8" />
          </Link>
        </div>
        <Link to="/gambar-ke-gambar" className={itemClass}>
          <ImagePlus className="size-6" />
          Foto
        </Link>
        <Link
          to="/teks-ke-gambar"
          hash="hasil"
          className={itemClass}
          activeOptions={{ includeHash: true }}
        >
          <svg
            viewBox="0 0 24 24"
            className="size-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z" />
          </svg>
          Hasil
        </Link>
      </div>
    </nav>
  );
}

export function PageHeader({ title }: { title: string }): ReactElement {
  return (
    <header className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-5 pt-6 pb-4">
      <Link
        to="/"
        aria-label="Kembali"
        className="flex size-11 items-center justify-center rounded-full bg-card shadow-soft"
      >
        <svg
          viewBox="0 0 24 24"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          aria-hidden="true"
        >
          <path d="m15 18-6-6 6-6" />
        </svg>
      </Link>
      <h1 className="truncate text-center text-xl font-extrabold">{title}</h1>
      <Link
        to="/"
        aria-label="Beranda"
        className="flex size-11 items-center justify-center rounded-full bg-card shadow-soft"
      >
        <Home className="size-5" />
      </Link>
    </header>
  );
}

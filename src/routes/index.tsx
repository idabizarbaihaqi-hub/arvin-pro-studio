import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Download, ImagePlus, ShieldCheck, Sparkles, Type, Users } from "lucide-react";
import type { ReactElement } from "react";
import { ArvinLogo } from "@/components/arvin/logo";
import { PhoneShell } from "@/components/arvin/shell";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ARVIN PRO — Teks & Foto Jadi Gambar Ultra Realistis" },
      {
        name: "description",
        content:
          "Buat foto ultra realistis dari teks, atau ubah pakaian dan suasana fotomu dengan wajah tetap sama.",
      },
      { property: "og:title", content: "ARVIN PRO — Teks & Foto Jadi Gambar Ultra Realistis" },
      {
        property: "og:description",
        content: "Buat 6 foto realistis sekaligus atau ubah fotomu dengan wajah tetap sama.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index(): ReactElement {
  return (
    <PhoneShell>
      <div className="rounded-b-[2rem] bg-card px-5 pt-8 pb-6 shadow-soft">
        <ArvinLogo />
      </div>

      <section className="relative mx-4 mt-5 overflow-hidden rounded-[1.75rem] bg-hero p-6 text-primary-foreground shadow-glow">
        <Sparkles className="absolute top-4 right-5 size-24 opacity-20" />
        <div className="absolute -right-10 -bottom-12 size-48 rounded-full bg-primary-foreground/10" />
        <h2 className="relative text-2xl leading-tight font-extrabold">
          Kreasi Tanpa Batas
          <br />
          Dengan AI Canggih
        </h2>
        <p className="relative mt-2 text-sm opacity-90">
          Foto seperti jepretan kamera HP asli, bukan seperti buatan AI.
        </p>
        <Link
          to="/teks-ke-gambar"
          className="relative mt-5 inline-flex items-center gap-2 rounded-full bg-card px-5 py-2.5 text-sm font-bold text-foreground"
        >
          Mulai Sekarang
          <span className="flex size-6 items-center justify-center rounded-full bg-primary-grad text-primary-foreground">
            <ArrowRight className="size-4" />
          </span>
        </Link>
      </section>

      <section className="px-4 pt-7">
        <h2 className="mb-4 border-l-4 border-primary pl-3 text-xl font-extrabold">Fitur Utama</h2>
        <div className="grid grid-cols-2 gap-3">
          <FeatureCard
            to="/teks-ke-gambar"
            icon={<Type className="size-9 text-primary" />}
            title="Teks To Image"
            desc="Ubah teks jadi 6 foto realistis sekaligus"
            btn="bg-primary-grad"
          />
          <FeatureCard
            to="/gambar-ke-gambar"
            icon={<ImagePlus className="size-9 text-accent" />}
            title="Image To Image"
            desc="Ganti pakaian & suasana, wajah tetap sama"
            btn="bg-pink-grad"
          />
        </div>
      </section>

      <section className="px-4 pt-7">
        <h2 className="mb-4 border-l-4 border-primary pl-3 text-xl font-extrabold">Keunggulan</h2>
        <div className="grid grid-cols-3 gap-3">
          <Perk icon={<Users className="size-7" />} label="6 Wajah Berbeda" />
          <Perk icon={<ShieldCheck className="size-7" />} label="Wajah Mirip Asli" />
          <Perk icon={<Download className="size-7" />} label="Simpan ke Galeri" />
        </div>
      </section>
    </PhoneShell>
  );
}

function FeatureCard(props: {
  to: "/teks-ke-gambar" | "/gambar-ke-gambar";
  icon: ReactElement;
  title: string;
  desc: string;
  btn: string;
}): ReactElement {
  return (
    <div className="flex flex-col items-center rounded-3xl bg-card p-4 text-center shadow-soft">
      <div className="flex size-16 items-center justify-center rounded-2xl bg-secondary">
        {props.icon}
      </div>
      <h3 className="mt-3 text-base font-extrabold">{props.title}</h3>
      <p className="mt-1 grow text-xs text-muted-foreground">{props.desc}</p>
      <Link
        to={props.to}
        className={`mt-4 inline-flex w-full items-center justify-center gap-1 rounded-full py-2.5 text-sm font-bold text-primary-foreground shadow-glow ${props.btn}`}
      >
        Mulai Sekarang <ArrowRight className="size-4" />
      </Link>
    </div>
  );
}

function Perk({ icon, label }: { icon: ReactElement; label: string }): ReactElement {
  return (
    <div className="flex flex-col items-center gap-2 rounded-2xl bg-card p-3 text-center text-primary shadow-soft">
      {icon}
      <span className="text-xs font-semibold text-foreground">{label}</span>
    </div>
  );
}

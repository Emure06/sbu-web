// components/Hero.tsx
import Link from "next/link";

type HeroProps = {
  badge?: string;
  title?: string;
  subtitle?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
};

export default function Hero({
  badge = "PT Suksessindo Buana Utama",
  title = "Mitra Terpercaya untuk Solusi Bisnis & Pengadaan",
  subtitle = "SBU menghadirkan produk dan layanan berkualitas dengan pendekatan profesional, cepat, dan berorientasi pada kepuasan pelanggan.",
  primaryCtaLabel = "Selengkapnya",
  primaryCtaHref = "#about",
}: HeroProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] items-center overflow-hidden bg-[#0b0b0e]"
    >
      {/* pengganti background image: tekstur garis vertikal gelap */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-30 [background-image:repeating-linear-gradient(90deg,rgba(255,255,255,0.06)_0,rgba(255,255,255,0.06)_2px,transparent_2px,transparent_16px)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/30"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-32 sm:px-10">
        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#d40000]">
          {badge}
        </p>

        <h1 className="mt-4 max-w-xl text-4xl font-normal text-white sm:text-5xl">
          {title}
        </h1>

        <p className="mt-5 max-w-sm text-xs leading-relaxed text-white/85">
          {subtitle}
        </p>

        <Link
          href={primaryCtaHref}
          className="mt-9 inline-block border-2 border-white bg-transparent px-8 py-3 text-lg text-white transition hover:bg-white hover:text-black"
        >
          {primaryCtaLabel}
        </Link>
      </div>
    </section>
  );
}
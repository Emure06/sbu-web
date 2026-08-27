// components/BringSection.tsx
"use client";

import { useState } from "react";

type ValueItem = { judul: string; deskripsi: string };

type BringSectionProps = {
  title?: string;
  visionTitle?: string;
  missionTitle?: string;
  valuesTitle?: string;
  vision?: string[];
  mission?: string[];
  values?: ValueItem[];
};

const fallbackVision = [
  "Menjadi perusahaan terpercaya dalam menyediakan solusi bisnis dan pengadaan.",
  "Mengutamakan profesionalisme, integritas, dan kepuasan pelanggan.",
];

const fallbackMission = [
  "Memberikan layanan berkualitas tinggi dengan respons yang cepat dan tepat.",
  "Membangun kemitraan jangka panjang yang saling menguntungkan.",
  "Meningkatkan kapasitas dan inovasi secara berkelanjutan.",
];

const fallbackValues: ValueItem[] = [
  { judul: "Integritas", deskripsi: "Jujur, transparan, dan bertanggung jawab." },
  { judul: "Profesional", deskripsi: "Bekerja rapi, cepat, dan fokus pada hasil." },
  { judul: "Kolaborasi", deskripsi: "Kerja sama sehat dengan pelanggan dan mitra." },
  { judul: "Kualitas", deskripsi: "Menjaga mutu layanan dan produk." },
];

export default function BringSection({
  title = "What we Bring",
  visionTitle = "Vision",
  missionTitle = "Mission",
  valuesTitle = "Values",
  vision = [],
  mission = [],
  values = [],
}: BringSectionProps) {
  const visionItems = vision.length > 0 ? vision : fallbackVision;
  const missionItems = mission.length > 0 ? mission : fallbackMission;
  const valueItems = values.length > 0 ? values : fallbackValues;

  const [active, setActive] = useState(0);
  const prev = () =>
    setActive((c) => (c === 0 ? valueItems.length - 1 : c - 1));
  const next = () =>
    setActive((c) => (c === valueItems.length - 1 ? 0 : c + 1));

  const ValueBar = ({ value }: { value: ValueItem }) => (
    <div className="bg-[#d9d9d9] px-5 py-4">
      <p className="text-sm font-bold text-slate-900">{value.judul}</p>
      <p className="mt-1 text-xs leading-relaxed text-slate-700">
        {value.deskripsi}
      </p>
    </div>
  );

  return (
    <section id="bring" className="bg-[#f8f8f8] px-6 py-16 sm:px-10">
      <h2 className="text-4xl font-medium text-[#d40000] sm:text-5xl">
        {title}
      </h2>

      <div className="mt-10 grid gap-12 lg:grid-cols-2">
        {/* kiri: vision + mission */}
        <div>
          <div className="border border-slate-300 border-t-4 border-t-slate-400 bg-[#efefef] p-6 shadow-[0_2px_6px_rgba(0,0,0,0.15)]">
            <h3 className="text-center text-lg text-[#d40000]">{visionTitle}</h3>
            <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-slate-900">
              {visionItems.map((item, i) => (
                <li key={`v-${i}`}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="mt-10 border border-slate-300 border-t-4 border-t-slate-500 bg-[#d9d9d9] p-6 shadow-[0_2px_6px_rgba(0,0,0,0.15)]">
            <h3 className="text-center text-lg text-[#d40000]">{missionTitle}</h3>
            <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-slate-900">
              {missionItems.map((item, i) => (
                <li key={`m-${i}`}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* kanan: ribbon values */}
        <div>
          <div className="relative">
            <div className="relative z-10 bg-[#d40000] py-3 text-center text-lg text-white shadow-md">
              {valuesTitle}
            </div>
            <div
              aria-hidden
              className="absolute left-0 top-full h-4 w-4 bg-[#a30000] [clip-path:polygon(0_0,100%_0,0_100%)]"
            />
            <div
              aria-hidden
              className="absolute right-0 top-full h-4 w-4 bg-[#a30000] [clip-path:polygon(0_0,100%_0,100%_100%)]"
            />

            <div className="relative mx-5 border border-slate-300 bg-[#f0f0f0] p-6 shadow-[0_2px_6px_rgba(0,0,0,0.15)]">
              {/* desktop: stack */}
              <div className="hidden space-y-7 md:block">
                {valueItems.map((value, i) => (
                  <ValueBar key={`d-${i}`} value={value} />
                ))}
              </div>

              {/* mobile: carousel panah */}
              <div className="relative md:hidden">
                <div className="overflow-hidden">
                  <div
                    className="flex transition-transform duration-500 ease-out"
                    style={{ transform: `translateX(-${active * 100}%)` }}
                  >
                    {valueItems.map((value, i) => (
                      <div key={`m-${i}`} className="w-full shrink-0 px-0.5">
                        <ValueBar value={value} />
                      </div>
                    ))}
                  </div>
                </div>

                {valueItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prev}
                      aria-label="Sebelumnya"
                      className="absolute left-1 top-1/2 -translate-y-1/2 bg-[#d40000] p-2 text-white"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={next}
                      aria-label="Berikutnya"
                      className="absolute right-1 top-1/2 -translate-y-1/2 bg-[#d40000] p-2 text-white"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </>
                )}

                {valueItems.length > 1 && (
                  <div className="mt-4 flex justify-center gap-2">
                    {valueItems.map((_, i) => (
                      <button
                        key={`dot-${i}`}
                        type="button"
                        aria-label={`Ke nilai ${i + 1}`}
                        onClick={() => setActive(i)}
                        className={`h-2 w-2 ${i === active ? "bg-[#d40000]" : "bg-slate-400"}`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
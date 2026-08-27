// components/ProductSection.tsx
"use client";

import { useState } from "react";

type ProductItem = {
  judul: string;
  deskripsi: string;
  gambar?: string;
  group?: string;
};

type ProductSectionProps = {
  title?: string;
  subtitle?: string;
  products?: ProductItem[];
};

const fallbackProducts: ProductItem[] = [
  { judul: "Produk Pengadaan", deskripsi: "Dukungan pengadaan barang operasional dengan proses rapi dan terkontrol.", group: "Group1" },
  { judul: "Solusi Operasional", deskripsi: "Layanan pendukung operasional bisnis yang efisien dan terarah.", group: "Group1" },
  { judul: "Kebutuhan Bisnis", deskripsi: "Penyediaan kebutuhan bisnis dengan kualitas dan ketepatan waktu.", group: "Group2" },
  { judul: "Layanan Kemitraan", deskripsi: "Kolaborasi dan kemitraan yang saling menguntungkan.", group: "Group2" },
  { judul: "Solusi Custom", deskripsi: "Penyesuaian layanan sesuai kebutuhan pelanggan.", group: "Group3" },
  { judul: "Dukungan Proyek", deskripsi: "Dukungan menyeluruh untuk kebutuhan proyek Anda.", group: "Group3" },
];

const normalize = (value?: string) => (value || "").trim().toLowerCase();
const getFirstImage = (gambar?: string) =>
  gambar ? gambar.split(",")[0]?.trim() || "" : "";

export default function ProductSection({
  title = "Product",
  products = [],
}: ProductSectionProps) {
  const productItems = products.length > 0 ? products : fallbackProducts;

  const groupTabs = Array.from(
    new Set(
      productItems
        .map((p) => p.group?.trim())
        .filter((g): g is string => Boolean(g))
    )
  );
  const tabs = ["all", ...(groupTabs.length > 0 ? groupTabs : ["Group1", "Group2", "Group3"])];

  const [activeTab, setActiveTab] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [selected, setSelected] = useState<ProductItem | null>(null);

  const perPage = 4;
  const filtered =
    activeTab === "all"
      ? productItems
      : productItems.filter((p) => normalize(p.group) === normalize(activeTab));
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const safePage = Math.min(currentPage, totalPages);
  const visible = filtered.slice((safePage - 1) * perPage, safePage * perPage);

  const changeTab = (tab: string) => {
    setActiveTab(tab);
    setCurrentPage(1);
  };

  const selectedImage = selected ? getFirstImage(selected.gambar) : "";

  return (
    <section id="products" className="bg-[#f8f8f8] px-6 py-16 sm:px-10">
      <h2 className="text-center text-2xl font-bold text-[#d40000]">{title}</h2>

      {/* tabs */}
      <div className="mt-10 flex flex-wrap gap-4">
        {tabs.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => changeTab(tab)}
              className={`min-w-[110px] flex-1 px-6 py-2 text-sm shadow-[0_2px_4px_rgba(0,0,0,0.25)] ${
                isActive
                  ? "bg-[#d40000] text-white [clip-path:polygon(0_0,86%_0,100%_50%,86%_100%,0_100%)]"
                  : "border border-slate-300 bg-[#f2f2f2] text-slate-800"
              }`}
            >
              {tab === "all" ? "All" : tab}
            </button>
          );
        })}
      </div>

      {/* grid kartu */}
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {visible.map((product, i) => {
          const image = getFirstImage(product.gambar);
          return (
            <article
              key={`p-${i}`}
              className="border border-slate-300 bg-white p-4 shadow-[0_2px_6px_rgba(0,0,0,0.15)]"
            >
              <div className="h-52 w-full overflow-hidden bg-slate-200">
                {image ? (
                  <img src={image} alt={product.judul} loading="lazy" className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-slate-300 to-slate-400">
                    <span className="text-2xl font-black text-white/60">SBU</span>
                  </div>
                )}
              </div>

              <div className="bg-[#efefef] p-4">
                <h3 className="text-xl text-slate-900">{product.judul}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">
                  {product.deskripsi}
                </p>
                <button
                  type="button"
                  onClick={() => setSelected(product)}
                  className="mt-3 inline-flex items-center gap-2 text-xs text-[#d40000] hover:underline"
                >
                  Read more
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
                  </svg>
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* pagination */}
      {totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={safePage === 1}
            className="border border-slate-300 bg-white px-4 py-2 text-sm text-slate-700 disabled:opacity-40"
          >
            Prev
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => setCurrentPage(page)}
              className={`h-9 w-9 text-sm ${
                safePage === page
                  ? "bg-[#d40000] text-white"
                  : "border border-slate-300 bg-white text-slate-700"
              }`}
            >
              {page}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={safePage === totalPages}
            className="border border-slate-300 bg-white px-4 py-2 text-sm text-slate-700 disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}

      {/* modal read more */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-black/60" onClick={() => setSelected(null)} />
          <div className="relative w-full max-w-2xl border border-slate-300 bg-white p-6 shadow-2xl sm:p-8">
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Tutup"
              className="absolute right-4 top-4 bg-[#d40000] p-2 text-white"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="h-56 w-full overflow-hidden bg-slate-200">
              {selectedImage ? (
                <img src={selectedImage} alt={selected.judul} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-slate-300 to-slate-400">
                  <span className="text-2xl font-black text-white/60">SBU</span>
                </div>
              )}
            </div>

            <h3 className="mt-5 text-2xl text-slate-900">{selected.judul}</h3>
            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-700">
              {selected.deskripsi}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
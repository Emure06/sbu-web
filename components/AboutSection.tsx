// components/AboutSection.tsx

type AboutSectionProps = {
  title?: string;
  description?: string;
  historyTitle?: string;
  historyText?: string;
};

function splitInHalf(text: string): [string, string] {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length < 2) return [text, ""];
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}

export default function AboutSection({
  title = "About us",
  description = "",
  historyTitle = "History",
  historyText = "PT Suksessindo Buana Utama berdiri dengan semangat untuk menjadi mitra terpercaya bagi berbagai kebutuhan bisnis dan pengadaan. Seiring berkembangnya kebutuhan pelanggan, kami terus beradaptasi, meningkatkan kualitas layanan, dan memperluas kapasitas operasional agar dapat memberikan solusi yang lebih baik, cepat, dan profesional.",
}: AboutSectionProps) {
  const [leftColumn, rightColumn] = splitInHalf(historyText);

  return (
    <section id="about" className="bg-[#f8f8f8]">
      {/* band diagonal */}
      <div className="relative h-20 sm:h-24">
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1000 80"
          preserveAspectRatio="none"
          aria-hidden
        >
          <rect width="1000" height="80" fill="#f0f0f0" />
          <polygon points="0,0 640,0 0,80" fill="#c9c9c9" />
          <polygon points="640,0 705,10 1000,60 1000,80 0,80" fill="#e8e8e8" />
          <polyline
            points="640,0 705,10 1000,60"
            fill="none"
            stroke="#b5b5b5"
            strokeWidth="2"
          />
        </svg>

        <h2 className="absolute left-[6%] top-1/2 -translate-y-1/2 text-2xl font-bold text-[#d40000] sm:text-3xl">
          {title}
        </h2>
      </div>

      <div className="h-px bg-slate-300" />

      <div className="px-6 py-12 sm:px-10">
        <div className="border border-slate-300 bg-white p-8 shadow-[0_2px_8px_rgba(0,0,0,0.12)] sm:p-12">
          <h3 className="text-center text-xl font-bold text-[#d40000]">
            {historyTitle}
          </h3>

          {description && (
            <p className="mx-auto mt-4 max-w-3xl text-center text-xs leading-relaxed text-slate-600">
              {description}
            </p>
          )}

          <div className="mt-8 grid gap-10 md:grid-cols-2">
            <p className="text-justify text-xs leading-relaxed text-slate-700">
              {leftColumn}
            </p>
            <p className="text-justify text-xs leading-relaxed text-slate-700">
              {rightColumn}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
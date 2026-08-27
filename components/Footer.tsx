// components/Footer.tsx

type ContactItem = {
  icon: "map" | "phone" | "email" | "clock";
  label: string;
  value: string;
  href?: string;
};

type FooterProps = {
  companyName?: string;
  tagline?: string;
  contactItems?: ContactItem[];
};

const quickLinks = [
  { label: "Beranda", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "What We Bring", href: "#bring" },
  { label: "Product", href: "#products" },
];

export default function Footer({
  companyName = "PT Suksessindo Buana Utama",
  tagline = "Mitra terpercaya untuk solusi bisnis, pengadaan, dan layanan profesional.",
  contactItems = [],
}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer id="kontak" className="bg-white">
      {/* area logo */}
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-16 sm:px-6">
        <p className="text-3xl font-black tracking-tight">
          <span className="text-red-600">S</span>
          <span className="text-blue-700">BU</span>
        </p>
      </div>

      {/* biru diagonal */}
      <div className="bg-[#0000e5] text-white [clip-path:polygon(0_72px,100%_0,100%_100%,0_100%)]">
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-28 sm:px-6">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h3 className="text-lg font-bold">{companyName}</h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-white/80">
                {tagline}
              </p>

              {contactItems.length > 0 && (
                <ul className="mt-6 space-y-2 text-sm">
                  {contactItems.map((item, index) => (
                    <li key={`${item.label}-${index}`}>
                      <span className="font-semibold">{item.label}: </span>
                      {item.href ? (
                        <a href={item.href} className="underline-offset-2 hover:underline">
                          {item.value}
                        </a>
                      ) : (
                        <span>{item.value}</span>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div>
              <h3 className="text-lg font-bold">Navigasi</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {quickLinks.map((link) => (
                  <li key={link.href} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 bg-white" aria-hidden />
                    <a href={link.href} className="hover:underline">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-white/25 pt-4 text-xs text-white/70">
            © {year} {companyName}. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
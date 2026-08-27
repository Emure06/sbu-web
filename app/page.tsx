// app/page.tsx
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import AboutSection from "../components/AboutSection";
import BringSection from "../components/BringSection";
import ProductSection from "../components/ProductSection";
import Footer from "../components/Footer";

// Sesuaikan dengan lokasi & export sheetService lo
import { getSheetData } from "../lib/sheetService";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "PT Suksessindo Buana Utama | Company Profile",
  description:
    "Company profile PT Suksessindo Buana Utama: tentang kami, visi misi, nilai perusahaan, dan produk.",
};

type ContactItem = {
  icon: "map" | "phone" | "email" | "clock";
  label: string;
  value: string;
  href?: string;
};

function firstString(value: unknown): string {
  if (value == null) return "";
  if (typeof value === "string") return value.trim();
  if (typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }
  if (Array.isArray(value)) return firstString(value[0]);
  if (typeof value === "object") {
    const values = Object.values(value as Record<string, unknown>);
    return firstString(values[0]);
  }
  return String(value);
}

function getTab(data: any, name: string): any {
  if (!data || typeof data !== "object") return [];
  const lower = name.toLowerCase();
  const foundKey = Object.keys(data).find((key) => key.toLowerCase() === lower);
  return foundKey ? (data as any)[foundKey] : [];
}

function toArray(value: unknown): any[] {
  if (Array.isArray(value)) return value;
  if (value && typeof value === "object") return [value];
  return [];
}

function getContentValue(content: any, key: string, fallback = ""): string {
  if (!content) return fallback;

  const lowerKey = key.toLowerCase();

  if (Array.isArray(content)) {
    const found = content.find((row) => {
      const rowKey = firstString(
        row?.key ?? row?.name ?? row?.kunci ?? ""
      ).toLowerCase();
      return rowKey === lowerKey;
    });

    if (!found) return fallback;

    const value = firstString(
      found.value ??
        found.nilai ??
        found.text ??
        found.teks ??
        found.description ??
        found
    );

    return value || fallback;
  }

  if (typeof content === "object") {
    const foundKey = Object.keys(content).find(
      (k) => k.toLowerCase() === lowerKey
    );

    if (!foundKey) return fallback;

    const raw = (content as any)[foundKey];
    const value = firstString(
      raw?.value ?? raw?.nilai ?? raw?.text ?? raw ?? ""
    );

    return value || fallback;
  }

  return fallback;
}

function pickContent(content: any, keys: string[], fallback: string): string {
  for (const key of keys) {
    const value = getContentValue(content, key, "");
    if (value) return value;
  }
  return fallback;
}

function getHistoryText(history: any): string {
  return toArray(history)
    .map((row) => {
      if (typeof row === "string") return row.trim();

      return firstString(
        row?.teks ??
          row?.text ??
          row?.history ??
          row?.cerita ??
          row?.value ??
          row?.deskripsi ??
          row
      );
    })
    .map((item) => item.trim())
    .filter(Boolean)
    .join("\n\n");
}

function getPoints(rows: any): string[] {
  return toArray(rows)
    .map((row) => {
      if (typeof row === "string") return row.trim();

      return firstString(
        row?.poin ??
          row?.point ??
          row?.text ??
          row?.teks ??
          row?.value ??
          row?.nilai ??
          row
      );
    })
    .map((item) => item.trim())
    .filter(Boolean);
}

function getValues(rows: any): { judul: string; deskripsi: string }[] {
  return toArray(rows)
    .map((row) => ({
      judul: firstString(
        row?.judul ?? row?.title ?? row?.nama ?? row?.judul ?? row
      ),
      deskripsi: firstString(
        row?.deskripsi ??
          row?.description ??
          row?.desc ??
          row?.isi ??
          ""
      ),
    }))
    .filter((item) => item.judul || item.deskripsi);
}

function getProducts(
  rows: any
): { judul: string; deskripsi: string; gambar?: string; group?: string }[] {
  return toArray(rows)
    .map((row) => ({
      judul: firstString(
        row?.judul ?? row?.title ?? row?.nama ?? row?.product ?? row
      ),
      deskripsi: firstString(
        row?.deskripsi ??
          row?.description ??
          row?.desc ??
          row?.isi ??
          ""
      ),
      gambar: firstString(
        row?.gambar ?? row?.image ?? row?.img ?? row?.foto ?? ""
      ),
      group: firstString(
        row?.group ??
          row?.grup ??
          row?.kategori ??
          row?.category ??
          ""
      ),
    }))
    .filter((item) => item.judul);
}

function getPhoneHref(value: string): string | undefined {
  const cleaned = value.replace(/[^\d+]/g, "");
  return cleaned ? `tel:${cleaned}` : undefined;
}

function getEmailHref(value: string): string | undefined {
  return value.includes("@") ? `mailto:${value}` : undefined;
}

function getContactItems(contactData: any): ContactItem[] {
  const rows = toArray(contactData);
  const items: ContactItem[] = [];

  rows.forEach((row) => {
    if (!row || typeof row !== "object") return;

    const keyLabel = firstString(
      row?.key ?? row?.label ?? row?.name ?? row?.kunci ?? ""
    );
    const value = firstString(
      row?.value ?? row?.nilai ?? row?.text ?? row?.teks ?? ""
    );

    if (keyLabel && value) {
      const lower = keyLabel.toLowerCase();

      if (
        lower.includes("alamat") ||
        lower.includes("address") ||
        lower.includes("lokasi")
      ) {
        items.push({ icon: "map", label: "Alamat", value });
      } else if (
        lower.includes("telepon") ||
        lower.includes("phone") ||
        lower.includes("telp") ||
        lower.includes("wa") ||
        lower.includes("whatsapp") ||
        lower.includes("mobile")
      ) {
        items.push({
          icon: "phone",
          label: "Telepon",
          value,
          href: getPhoneHref(value),
        });
      } else if (lower.includes("email") || lower.includes("mail")) {
        items.push({
          icon: "email",
          label: "Email",
          value,
          href: getEmailHref(value),
        });
      } else if (
        lower.includes("jam") ||
        lower.includes("hour") ||
        lower.includes("operasional")
      ) {
        items.push({ icon: "clock", label: "Jam Operasional", value });
      } else {
        items.push({ icon: "map", label: keyLabel, value });
      }

      return;
    }

    const address = firstString(
      row?.alamat ?? row?.address ?? row?.lokasi ?? ""
    );
    const phone = firstString(
      row?.telepon ??
        row?.phone ??
        row?.telp ??
        row?.wa ??
        row?.whatsapp ??
        row?.mobile ??
        ""
    );
    const email = firstString(row?.email ?? row?.mail ?? "");
    const hours = firstString(
      row?.jam ??
        row?.hours ??
        row?.jam_operasional ??
        row?.operasional ??
        ""
    );

    if (address) {
      items.push({ icon: "map", label: "Alamat", value: address });
    }

    if (phone) {
      items.push({
        icon: "phone",
        label: "Telepon",
        value: phone,
        href: getPhoneHref(phone),
      });
    }

    if (email) {
      items.push({
        icon: "email",
        label: "Email",
        value: email,
        href: getEmailHref(email),
      });
    }

    if (hours) {
      items.push({ icon: "clock", label: "Jam Operasional", value: hours });
    }
  });

  return items.filter(
    (item, index, self) =>
      self.findIndex(
        (i) => i.label === item.label && i.value === item.value
      ) === index
  );
}

export default async function HomePage() {
  let sheet: any = null;

  try {
    sheet = await getSheetData();
  } catch (error) {
    console.error("Gagal fetch data Google Sheets:", error);
  }

  const root = sheet?.data ?? sheet?.result ?? sheet ?? {};

  const content = getTab(root, "content");
  const history = getTab(root, "history");
  const vision = getTab(root, "vision");
  const mission = getTab(root, "mission");
  const values = getTab(root, "values");
  const products = getTab(root, "products");
  const kontak = getTab(root, "kontak");

  const companyName = pickContent(
    content,
    ["company_name", "companyName", "nama_perusahaan", "company"],
    "PT Suksessindo Buana Utama"
  );

  const tagline = pickContent(
    content,
    ["tagline", "company_tagline", "slogan"],
    "Mitra terpercaya untuk solusi bisnis, pengadaan, dan layanan profesional."
  );

  const heroBadge = pickContent(
    content,
    ["hero_badge", "badge"],
    companyName
  );

  const heroTitle = pickContent(
    content,
    ["hero_title", "title", "judul", "heading"],
    "Mitra Terpercaya untuk Solusi Bisnis & Pengadaan"
  );

  const heroSubtitle = pickContent(
    content,
    ["hero_subtitle", "subtitle", "deskripsi_hero"],
    "SBU menghadirkan produk dan layanan berkualitas dengan pendekatan profesional, cepat, dan berorientasi pada kepuasan pelanggan."
  );

  const aboutTitle = pickContent(
    content,
    ["about_title", "tentang_title", "judul_tentang"],
    "Tentang PT Suksessindo Buana Utama"
  );

  const aboutDescription = pickContent(
    content,
    ["about_description", "tentang_deskripsi", "deskripsi_tentang"],
    "PT Suksessindo Buana Utama adalah perusahaan yang berkomitmen menghadirkan solusi bisnis dan pengadaan yang andal. Kami mengedepankan kualitas layanan, ketepatan waktu, serta hubungan kemitraan jangka panjang dengan pelanggan."
  );

  const historyTitle = pickContent(
    content,
    ["history_title", "sejarah_title", "judul_sejarah"],
    "Perjalanan Kami"
  );

  const productTitle = pickContent(
    content,
    ["product_title", "products_title", "judul_produk"],
    "Produk & Solusi"
  );

  const productSubtitle = pickContent(
    content,
    ["product_subtitle", "products_subtitle", "deskripsi_produk"],
    "Jelajahi berbagai produk dan layanan yang kami sediakan untuk mendukung kebutuhan bisnis Anda."
  );

  const historyText = getHistoryText(history);
  const visionPoints = getPoints(vision);
  const missionPoints = getPoints(mission);
  const valueItems = getValues(values);
  const productItems = getProducts(products);
  const contactItems = getContactItems(kontak);

  return (
    <>
      <Navbar />

      <main className="overflow-hidden">
        <Hero
          badge={heroBadge}
          title={heroTitle}
          subtitle={heroSubtitle}
        />

        <AboutSection
          title={aboutTitle}
          description={aboutDescription}
          historyTitle={historyTitle}
          historyText={historyText}
        />

        <BringSection
          vision={visionPoints}
          mission={missionPoints}
          values={valueItems}
        />

        <ProductSection
          title={productTitle}
          subtitle={productSubtitle}
          products={productItems}
        />
      </main>

      <Footer
        companyName={companyName}
        tagline={tagline}
        contactItems={contactItems}
      />
    </>
  );
}
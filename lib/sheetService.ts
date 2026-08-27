// lib/sheetService.ts

const SHEET_URL =
  process.env.NEXT_PUBLIC_APPS_SCRIPT_URL ||
  process.env.APPS_SCRIPT_URL ||
  process.env.NEXT_PUBLIC_SHEET_URL ||
  process.env.SHEET_URL ||
  "";

export type SheetData = Record<string, unknown>;

export async function getSheetData(): Promise<SheetData> {
  if (!SHEET_URL) {
    throw new Error(
      "URL Apps Script belum diisi. Tambahkan NEXT_PUBLIC_APPS_SCRIPT_URL di .env.local"
    );
  }

  const res = await fetch(SHEET_URL, { cache: "no-store" });

  if (!res.ok) {
    throw new Error(
      `Gagal fetch Google Sheets: ${res.status} ${res.statusText}`
    );
  }

  const json = (await res.json()) as SheetData;
  return json;
}
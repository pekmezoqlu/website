import type { Urun } from "@/lib/urunler";

const TR_HARF: Record<string, string> = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u" };

// "Başak", "BASAK", "basak" aynı sonucu versin diye Türkçe karakterleri
// ASCII karşılıklarına indirir. toLocaleLowerCase("tr") "I"yı "ı"ya, "İ"yi "i"ye
// çevirdiği için büyük harfle yazılan aramalar da doğru eşleşir.
export function aramaNormalize(s: string): string {
  return s
    .toLocaleLowerCase("tr")
    .replace(/[çğıöşü]/g, (h) => TR_HARF[h])
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function urunAramaEslesir(urun: Urun, sorgu: string): boolean {
  const q = aramaNormalize(sorgu);
  if (!q) return false;
  return aramaNormalize(`${urun.marka} ${urun.model}`).includes(q);
}

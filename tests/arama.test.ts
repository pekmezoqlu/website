import { describe, it, expect } from "vitest";
import { aramaNormalize, urunAramaEslesir } from "@/lib/arama";
import { urunler } from "@/lib/urunler";

describe("Türkçe karakter duyarsız arama", () => {
  it("Türkçe harfleri ve büyük harfleri ASCII küçük harfe indirir", () => {
    expect(aramaNormalize("BAŞAK")).toBe("basak");
    expect(aramaNormalize("Tümosan")).toBe("tumosan");
    expect(aramaNormalize("KIYMET")).toBe("kiymet");
    expect(aramaNormalize("İMT")).toBe("imt");
  });

  it("'basak' yazınca Başak ilanları bulunur", () => {
    const sonuc = urunler.filter((u) => urunAramaEslesir(u, "basak"));
    expect(sonuc.length).toBeGreaterThan(0);
    expect(sonuc.every((u) => u.marka === "Başak")).toBe(true);
    expect(sonuc.length).toBe(urunler.filter((u) => urunAramaEslesir(u, "Başak")).length);
  });

  it("marka + model birlikte aranabilir", () => {
    expect(urunler.some((u) => urunAramaEslesir(u, "basak 2075"))).toBe(true);
    expect(urunler.some((u) => urunAramaEslesir(u, "erkunt kiymet"))).toBe(true);
  });

  it("boş sorgu hiçbir şeyle eşleşmez", () => {
    expect(urunler.some((u) => urunAramaEslesir(u, "   "))).toBe(false);
  });
});

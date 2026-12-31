import type { Metadata } from "next";

// page.tsx bir client component olduğu için metadata burada tanımlanıyor.
export const metadata: Metadata = {
  title: "Fiyat Teklifi Al",
  description: "Traktörünüzün bilgilerini ve fotoğraflarını gönderin, Pekmezoğlu Motorlu Araçlar en kısa sürede sizi arasın.",
};

export default function TeklifLayout({ children }: { children: React.ReactNode }) {
  return children;
}

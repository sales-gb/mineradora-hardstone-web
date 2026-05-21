import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/sections/home/hero-section";
import { ManifestoSection } from "@/components/sections/home/manifesto-section";
import { StatsSection } from "@/components/sections/home/stats-section";
import { ProcessSection } from "@/components/sections/home/process-section";
import { GoldPriceSection } from "@/components/sections/home/gold-price-section";
import { CertificationsSection } from "@/components/sections/home/certifications-section";
import { DandaraSection } from "@/components/sections/home/dandara-section";
import { InvestorsSection } from "@/components/sections/home/investors-section";

export const revalidate = 900;

export const metadata: Metadata = {
  title: "Hardstone Mineradora | Extração de Ouro",
  description:
    "Quatorze anos de extração responsável de ouro em sete estados brasileiros. Operação verticalizada, cadeia de custódia auditável e conformidade integral com ANM, IBAMA e LBMA.",
  keywords: [
    "mineradora",
    "extração de ouro",
    "Hardstone",
    "Mato Grosso",
    "mineração responsável",
    "ISO 17025",
    "ANM",
    "IBAMA",
    "LBMA",
    "Good Delivery",
    "investimento em ouro",
  ],
  openGraph: {
    title: "Hardstone Mineradora | Extração de Ouro",
    description: "Quatorze anos de extração responsável de ouro em sete estados brasileiros.",
    url: "https://hardstone.com.br",
    images: [{ url: "https://hardstone.com.br/og-image.jpg", width: 1200, height: 630, alt: "Hardstone Mineradora" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hardstone Mineradora | Extração de Ouro",
    description: "Quatorze anos de extração responsável de ouro em sete estados brasileiros.",
    images: ["https://hardstone.com.br/og-image.jpg"],
  },
};

export default function HomePage() {
  return (
    <main className="page" data-ready="1">
      <div style={{ position: "sticky", top: 0, zIndex: 1 }}>
        <HeroSection />
      </div>
      <ManifestoSection />
      <StatsSection />
      <ProcessSection />
      <GoldPriceSection />
      <CertificationsSection />
      <DandaraSection />
      <InvestorsSection />
      <Footer />
    </main>
  );
}

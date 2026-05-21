import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/operacoes/hero-section";
import { GeographySection } from "@/components/sections/operacoes/geography-section";
import { FrentesSection } from "@/components/sections/operacoes/frentes-section";
import { ProcessSection } from "@/components/sections/operacoes/process-section";
import { BlockchainSection } from "@/components/sections/operacoes/blockchain-section";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "Operações | Hardstone Mineradora",
  description:
    "Doze frentes ativas em sete estados. Lavra verticalizada, beneficiamento próprio, fundição em Cuiabá e rastreabilidade blockchain do furo à barra.",
};

export default function OperacoesPage() {
  return (
    <main>
      <HeroSection />
      <GeographySection />
      <FrentesSection />
      <ProcessSection />
      <BlockchainSection />
      <Footer />
    </main>
  );
}

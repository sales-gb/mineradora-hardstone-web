import { HeroSection } from "@/components/sections/sustentabilidade/hero-section";
import { EnvIndicatorsSection } from "@/components/sections/sustentabilidade/env-indicators-section";
import { CertificationsSection } from "@/components/sections/sustentabilidade/certifications-section";
import { BlockchainSection } from "@/components/sections/sustentabilidade/blockchain-section";
import { Footer } from "@/components/layout/footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sustentabilidade & Certificações — Hardstone Mineradora",
  description:
    "ISO 17025, LBMA Good Delivery, licenciamento integral IBAMA e blockchain do furo à barra. Quatorze anos sem auto de infração ambiental.",
};

export default function SustentabilidadePage() {
  return (
    <>
      <HeroSection />
      <EnvIndicatorsSection />
      <CertificationsSection />
      <BlockchainSection />
      <Footer />
    </>
  );
}

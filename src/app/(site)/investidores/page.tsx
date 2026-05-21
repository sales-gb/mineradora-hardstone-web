import { HeroSection } from "@/components/sections/investidores/hero-section";
import { OfferingSection } from "@/components/sections/investidores/offering-section";
import { IrContactSection } from "@/components/sections/investidores/ir-contact-section";
import { BlockchainSection } from "@/components/sections/investidores/blockchain-section";
import { Footer } from "@/components/layout/footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Investidores — Hardstone Mineradora",
  description:
    "Ouro físico certificado .9995, pedras ornamentais e contratos de longo prazo. Dossiê técnico disponível sob NDA. Fale com nossa diretoria de IR.",
};

export default function InvestidoresPage() {
  return (
    <>
      <HeroSection />
      <OfferingSection />
      <IrContactSection />
      <BlockchainSection />
      <Footer />
    </>
  );
}

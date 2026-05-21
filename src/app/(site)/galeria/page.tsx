import { HeroSection } from "@/components/sections/galeria/hero-section";
import { GallerySection } from "@/components/sections/galeria/gallery-section";
import { Footer } from "@/components/layout/footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Galeria de Ativos — Hardstone Mineradora",
  description:
    "Ambiente visual da operação Hardstone. Frentes de lavra, logística e operação — todas as fotos em alta resolução.",
};

export default function GaleriaPage() {
  return (
    <>
      <HeroSection />
      <GallerySection />
      <Footer />
    </>
  );
}

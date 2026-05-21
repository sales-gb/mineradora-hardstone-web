import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/sobre/hero-section";
import { ManifestoSection } from "@/components/sections/sobre/manifesto-section";
import { TimelineSection } from "@/components/sections/sobre/timeline-section";
import { TeamSection } from "@/components/sections/sobre/team-section";
import { ValuesSection } from "@/components/sections/sobre/values-section";
import { DandaraTeaser } from "@/components/sections/sobre/dandara-teaser";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "Sobre | Hardstone Mineradora",
  description:
    "Fundada em 2011, a Hardstone opera em sete estados brasileiros com cadeia verticalizada do furo à barra. Conheça nossa história, equipe e o Projeto Dandara.",
};

export default function SobrePage() {
  return (
    <main>
      <HeroSection />
      <ManifestoSection />
      <TimelineSection />
      <TeamSection />
      <ValuesSection />
      <DandaraTeaser />
      <Footer />
    </main>
  );
}

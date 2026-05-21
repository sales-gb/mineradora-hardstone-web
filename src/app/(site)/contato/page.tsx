import { HeroSection } from "@/components/sections/contato/hero-section";
import { ChannelsSection } from "@/components/sections/contato/channels-section";
import { ContactFormSection } from "@/components/sections/contato/contact-form-section";
import { LocationSection } from "@/components/sections/contato/location-section";
import { Footer } from "@/components/layout/footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contato — Hardstone Mineradora",
  description:
    "Fale diretamente com a equipe Hardstone. Investor Relations, Operações, Imprensa e Projeto Dandara. Atendimento em até 24h úteis.",
};

export default function ContatoPage() {
  return (
    <>
      <HeroSection />
      <ChannelsSection />
      <ContactFormSection />
      <LocationSection />
      <Footer />
    </>
  );
}

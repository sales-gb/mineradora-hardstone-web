import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/legal-page";

export const metadata: Metadata = {
  title: "Termos de Uso — Hardstone Mineradora",
  description: "Regras gerais de uso dos canais digitais da Hardstone e da relação contratual com investidores, parceiros e fornecedores.",
};

export default function TermosPage() {
  return (
    <LegalPage
      num="L2"
      eyebrow="Termos"
      title="Termos de"
      em="Uso."
      lede="Regras gerais de uso dos canais digitais da Hardstone e da relação contratual com investidores, parceiros e fornecedores."
      sections={[
        { h: "Aceitação", p: ["Ao navegar nos canais digitais da Hardstone, você concorda com estes termos. Para relações contratuais formais, prevalecem os instrumentos específicos assinados pelas partes."] },
        { h: "Uso dos canais", p: ["Os conteúdos publicados têm finalidade informativa. Valores de cotação e indicadores são meramente referenciais; pricing comercial é negociado caso a caso pela diretoria de IR."] },
        { h: "Propriedade intelectual", p: ["Logotipos, fotos, textos, dossiês e o ledger blockchain são propriedade da Hardstone. Reprodução parcial mediante autorização escrita. Imprensa pode citar com link de referência."] },
        { h: "Limitação de responsabilidade", p: ["A Hardstone não se responsabiliza por decisões de investimento tomadas sem o dossiê confidencial e sem orientação de IR. Conteúdos públicos são informativos, não prospectivos."] },
        { h: "Jurisdição", p: ["Fica eleito o foro da comarca de Cuiabá/MT para dirimir quaisquer controvérsias, com renúncia expressa a qualquer outro, por mais privilegiado que seja."] },
      ]}
    />
  );
}

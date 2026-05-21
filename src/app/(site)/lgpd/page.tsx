import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/legal-page";

export const metadata: Metadata = {
  title: "LGPD — Hardstone Mineradora",
  description: "Tratamos dados pessoais conforme a Lei nº 13.709/2018 — desde a coleta até a eliminação. Encarregado de Dados nominal e disponível.",
};

export default function LGPDPage() {
  return (
    <LegalPage
      num="L4"
      eyebrow="LGPD"
      title="Adequação à"
      em="LGPD."
      lede="Tratamos dados pessoais conforme a Lei nº 13.709/2018 — desde a coleta até a eliminação. Encarregado de Dados nominal e disponível."
      sections={[
        { h: "Encarregado de Dados (DPO)", p: ["Nome: Helena Vasconcellos. E-mail: dpo@hardstone.com.br. Endereço para correspondência física: Rua das Esmeraldas, 1450, Cuiabá/MT."] },
        { h: "Bases legais", p: ["Tratamos dados sob as bases legais de consentimento, execução de contrato, cumprimento de obrigação legal e legítimo interesse, conforme o caso e devidamente documentado."] },
        { h: "Transferência internacional", p: ["Em contratos com investidores estrangeiros, podemos transferir dados para a Suíça, União Europeia e jurisdições com nível adequado de proteção. Cláusulas-padrão e medidas técnicas aplicadas."] },
        { h: "Retenção e eliminação", p: ["Dados comerciais são retidos por 10 anos após o encerramento do contrato, conforme legislação tributária. Dados de contato são eliminados em até 24 meses sem nova interação."] },
        { h: "Exercício de direitos", p: ["Toda solicitação é registrada em ledger interno, com prazo máximo de 15 dias úteis para resposta. Em caso de negativa, fundamentamos por escrito com base legal aplicável."] },
      ]}
    />
  );
}

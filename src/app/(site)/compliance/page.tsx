import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/legal-page";

export const metadata: Metadata = {
  title: "Compliance — Hardstone Mineradora",
  description: "Conformidade ativa com ANM, IBAMA e Receita Federal. Diretoria jurídica dedicada e auditoria semestral aberta ao Ministério Público.",
};

export default function CompliancePage() {
  return (
    <LegalPage
      num="L3"
      eyebrow="Compliance"
      title="Código de"
      em="Ética & Conduta."
      lede="Conformidade ativa com ANM, IBAMA e Receita Federal. Diretoria jurídica dedicada e auditoria semestral aberta ao Ministério Público."
      sections={[
        { h: "Princípios", p: ["Honestidade, transparência, lealdade institucional e respeito absoluto à legislação brasileira e aos tratados internacionais aplicáveis à mineração de ouro."] },
        { h: "Anticorrupção", p: ["Tolerância zero a qualquer forma de pagamento facilitador, propina ou favorecimento indevido. Diretoria, colaboradores e fornecedores assinam termo anual de conduta. Canal de denúncia anônimo via Linha Direta."] },
        { h: "Conflito de interesses", p: ["Diretores e colaboradores declaram, anualmente, qualquer participação societária, parentesco ou relação contratual que possa configurar conflito de interesses com a Hardstone."] },
        { h: "Cadeia de fornecedores", p: ["Fornecedores passam por due diligence documental antes do credenciamento. Mantemos lista negra de empresas envolvidas em irregularidades trabalhistas, ambientais ou tributárias."] },
        { h: "Canal de denúncia", p: ["Denúncias podem ser feitas anonimamente em linhadireta.hardstone.com.br ou pelo telefone +55 65 3000-0099. Apurações são conduzidas por comitê independente, com prazo de até 60 dias."] },
      ]}
    />
  );
}

import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/legal-page";

export const metadata: Metadata = {
  title: "Política de Privacidade — Hardstone Mineradora",
  description: "A Hardstone trata dados pessoais com a mesma seriedade com que trata cada lote de ouro: rastreio, custódia e auditoria.",
};

export default function PrivacidadePage() {
  return (
    <LegalPage
      num="L1"
      eyebrow="Privacidade"
      title="Política de"
      em="Privacidade."
      lede="A Hardstone trata dados pessoais com a mesma seriedade com que trata cada lote de ouro: rastreio, custódia e auditoria."
      sections={[
        { h: "Quem somos", p: ["Hardstone Mineradora Ltda., CNPJ 00.000.000/0001-00, com sede em Cuiabá/MT. Esta política descreve como tratamos dados pessoais coletados em nossos canais digitais e em interações comerciais."] },
        { h: "Dados que coletamos", p: ["Coletamos nome, e-mail, telefone, empresa e mensagem de contato quando você nos escreve pelos formulários. Em interações comerciais, podemos coletar CPF, CNPJ, e endereço para fins contratuais.", "Não usamos cookies de rastreio publicitário. Cookies essenciais apenas para preferências de idioma e funcionamento do site."] },
        { h: "Finalidades do tratamento", p: ["Atender solicitações de contato, viabilizar contratos, cumprir obrigações legais (ANM, IBAMA, Receita Federal) e prevenir fraudes. Não compartilhamos dados com terceiros sem base legal."] },
        { h: "Seus direitos", p: ["Você pode solicitar acesso, correção, exclusão, anonimização ou portabilidade dos seus dados a qualquer momento, escrevendo para privacidade@hardstone.com.br. Respondemos em até 15 dias úteis."] },
        { h: "Segurança", p: ["Mantemos dados em servidores com criptografia em repouso e em trânsito, acesso restrito por MFA e auditoria contínua. Em caso de incidente, comunicamos a ANPD e os titulares nos prazos da LGPD."] },
      ]}
    />
  );
}

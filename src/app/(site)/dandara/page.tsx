import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "Projeto Dandara — Hardstone Mineradora",
  description:
    "312 crianças atendidas, 9 anos ininterruptos. Jiu-jitsu, reforço escolar e duas refeições diárias. Financiado integralmente pela Hardstone desde 2017.",
};

const PROFILES = [
  { age: "11 anos", name: "Lucas Pereira", bio: "Faixa amarela. Filho de operador de comboio. No projeto desde 2022. Quer ser geólogo.", img: "RETRATO · LUCAS · TATAME" },
  { age: "13 anos", name: "Sophia Andrade", bio: "Faixa laranja. Mãe trabalha na planta gravimétrica. Campeã regional 2025.", img: "RETRATO · SOPHIA · TATAME" },
  { age: "9 anos", name: "Mateus Santos", bio: "Faixa branca. Reforço escolar três vezes por semana. Adora matemática.", img: "RETRATO · MATEUS · REFEITÓRIO" },
];

const STATS = [
  { n: "312", l: "Crianças atendidas · 2025" },
  { n: "9", l: "Anos contínuos" },
  { n: "47", l: "Atletas federados" },
];

export default function DandaraPage() {
  return (
    <main className="page" data-ready="1">
      <div className="ph">
        <div className="container">
          <Link href="/" className="ph__back">Voltar ao início</Link>
          <div className="ph__grid">
            <div>
              <div className="eyebrow" style={{ color: "rgba(240,208,128,0.7)", marginBottom: 24 }}>
                <span className="dot" />Projeto social · 06 · Hardstone
              </div>
              <h1 className="display">
                <span className="lineClip"><span>Projeto</span></span>
                <span className="lineClip"><span><em>Dandara.</em></span></span>
              </h1>
            </div>
            <div>
              <p className="lede reveal">
                312 crianças atendidas, 9 anos ininterruptos. Jiu-jitsu, reforço escolar e duas refeições por dia. Financiado integralmente pela Hardstone desde 2017.
              </p>
              <div className="ph__meta reveal" data-delay="1">
                <div><b>312</b>crianças em 2025</div>
                <div><b>9</b>anos contínuos</div>
                <div><b>47</b>atletas federados</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="about__story">
            <aside className="about__story-side">
              <div className="eyebrow"><span className="dot" />Manifesto Dandara</div>
              <div className="about__pull">
                Não tiramos riqueza de uma terra sem deixá-la melhor. O Dandara é a forma operacional dessa frase.
                <div className="about__pull-sig">— Diretoria Hardstone</div>
              </div>
            </aside>
            <div className="about__story-body reveal">
              <p>O Projeto Dandara nasceu em 2017, no mesmo mês em que inauguramos nossa fundição em Cuiabá. A coincidência foi intencional: queríamos amarrar o crescimento operacional ao compromisso com o entorno das frentes de lavra. Hoje atendemos 312 crianças entre 6 e 14 anos com aulas de jiu-jitsu, reforço escolar e duas refeições diárias.</p>
              <p>A coordenação é compartilhada por psicólogos, professores da rede pública municipal e atletas faixa-preta. O orçamento anual de R$ 4,2 milhões é integralmente bancado pela Hardstone — não buscamos patrocínio externo, não emitimos selo verde, não fazemos campanha. O projeto existe porque mineradoras sérias devolvem parte da renda em forma de oportunidade.</p>
              <p>Em 2034, quando se abrir a próxima janela de renovação ANM, queremos ter formado mil crianças. Até lá, cada barra que sai da nossa fundição financia, em média, duas crianças por um mês inteiro de projeto. É a métrica de impacto que escolhemos publicar.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section--tight" style={{ background: "var(--hs-green)" }}>
        <div className="container">
          <div className="dan-stats" style={{ marginTop: 0 }}>
            {STATS.map((s, i) => (
              <div className="dan-stat" key={i}>
                <div className="dan-stat__n">{s.n}</div>
                <div className="dan-stat__l">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="sec-hd">
            <div className="sec-hd__num reveal">— 02 / 03</div>
            <h2 className="display h2 reveal" data-delay="1">
              Três <em>histórias</em> do tatame.
            </h2>
            <span className="mono reveal" data-delay="2" style={{ color: "var(--hs-ink-soft)" }}>2025</span>
          </div>
          <div className="dnd__profile-grid">
            {PROFILES.map((p, i) => (
              <div className="dnd__profile reveal" key={i} data-delay={i + 1}>
                <div className="dnd__photo"><span className="mono">{p.img}</span></div>
                <div className="dnd__age">{p.age}</div>
                <h3 className="dnd__pname">{p.name}</h3>
                <p className="dnd__pbio">{p.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

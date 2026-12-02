import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";
import FadeIn from "@/components/FadeIn";
import CMSMarkdown from "@/components/CMSMarkdown";
import SEO from "@/components/SEO";
import { usePageFields } from "@/hooks/useCMS";
import { field } from "@/lib/cms";
import { planos } from "./PlanosAtuacaoPage";

type Cfg = { key: string; path: string; titulo: string; sub: string; intro: string; termos: RegExp; orgaos?: string[] };

const Eixo = ({ c }: { c: Cfg }) => {
  const f = usePageFields(c.key);
  const grupos = planos
    .map((p) => ({ ...p, projetos: p.projetos.filter((x) => (c.orgaos?.includes(p.sigla) ?? false) || c.termos.test(`${x.nome} ${x.descricao}`)) }))
    .filter((p) => p.projetos.length > 0);
  const total = grupos.reduce((s, g) => s + g.projetos.length, 0);
  return (
    <PageLayout>
      <SEO title={`${c.titulo} | APOGESP`} description={c.sub} path={c.path} />
      <PageHero label={field(f, `${c.key}.hero.label`, "Atuação")} title={field(f, `${c.key}.hero.titulo`, c.titulo)} subtitle={field(f, `${c.key}.hero.subtitulo`, c.sub)} />
      <section className="py-16 bg-background">
        <div className="container max-w-3xl">
          <FadeIn>
            <CMSMarkdown fields={f} fieldKey={`${c.key}.intro.texto`} fallback={c.intro} />
            <p className="mt-6 text-sm text-muted-foreground">{total} projetos em {grupos.length} órgãos</p>
          </FadeIn>
        </div>
      </section>
      <section className="py-16 bg-muted/30">
        <div className="container max-w-5xl grid gap-6 md:grid-cols-2">
          {grupos.map((g) => (
            <div key={g.sigla} className="h-full border border-border bg-background p-6">
              <p className="text-xs tracking-widest uppercase text-accent">{g.sigla}</p>
              <h2 className="font-display text-xl text-primary mt-1 mb-4">{g.orgao}</h2>
              <ul className="space-y-3">
                {g.projetos.map((p) => (
                  <li key={p.nome}>
                    <p className="font-medium text-foreground">{p.nome}</p>
                    <p className="text-sm text-muted-foreground">{p.descricao}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </PageLayout>
  );
};

const nota = " A lista reúne as iniciativas previstas nos Planos de Atuação Institucional vigentes.";
export const PlanejamentoFiscalPage = () => <Eixo c={{ key: "planejamento", path: "/planejamento-gestao-fiscal", titulo: "Planejamento, Gestão e Eficiência Fiscal", sub: "Metas de governo, qualidade do gasto, arrecadação e governança de processos.", intro: "APPGGs contribuem para o planejamento, o monitoramento de metas e a qualidade do gasto público municipal." + nota, termos: /metas|fiscal|gasto|or[cç]ament|arrecada|d[ií]vida|tribut|planejamento|estrat[eé]g|processos|bonifica|desempenho|custos|financ/i }} />;
export const PoliticasSociaisPage = () => <Eixo c={{ key: "sociais", path: "/politicas-sociais", titulo: "Políticas Sociais e Direitos Humanos", sub: "Assistência social, primeira infância, inclusão e direitos humanos.", intro: "APPGGs atuam na gestão de políticas voltadas à população mais vulnerável da cidade." + nota, orgaos: ["SMADS", "SMDHC", "SMPED"], termos: /social|socia|inf[aâ]ncia|crian|direitos|rua|acolhi|defici|vulner|mulher|idos|juventude|racial|viol[eê]ncia|inclus/i }} />;
export const HabitacaoUrbanismoPage = () => <Eixo c={{ key: "urbanismo", path: "/habitacao-urbanismo-obras", titulo: "Habitação, Urbanismo e Obras", sub: "Habitação de interesse social, regularização, licenciamento, obras e zeladoria.", intro: "APPGGs apoiam a gestão de contratos complexos e a coordenação territorial da cidade." + nota, orgaos: ["SEHAB", "SMUL", "SIURB", "SMSUB"], termos: /habita|moradia|urban|obra|licencia|fundi[aá]ri|zeladoria|subprefeit|territ|edifica|mobilidade|vi[aá]ri/i }} />;
export const ParceriasConcessoesPage = () => <Eixo c={{ key: "parcerias", path: "/desestatizacao-parcerias", titulo: "Desestatização, Parcerias e Concessões", sub: "Concessões, PPPs, desestatização e parcerias com a sociedade civil.", intro: "APPGGs atuam na estruturação e fiscalização de concessões, PPPs e parcerias." + nota, orgaos: ["SEDP"], termos: /concess|PPP|parceri|desestatiz|privatiz|MROSC|terceiro setor|OSC|conv[eê]nio|contrato|regula/i }} />;

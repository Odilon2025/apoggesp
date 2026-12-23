import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";
import FadeIn from "@/components/FadeIn";
import CMSMarkdown from "@/components/CMSMarkdown";
import SEO from "@/components/SEO";
import { usePageFields } from "@/hooks/useCMS";
import { field, getPlanos } from "@/lib/cms";
import { useQuery } from "@tanstack/react-query";
import { translatePublished as t, isTranslated } from "@/lib/english";
import { planos } from "./PlanosAtuacaoPage";
import { useParams } from "react-router-dom";
import NotFound from "./NotFound";

type Cfg = { key: string; path: string; titulo: string; sub: string; intro: string; termos: RegExp; orgaos?: string[]; en?: boolean };

const Eixo = ({ c }: { c: Cfg }) => {
  const f = usePageFields(c.key);
  const q = useQuery({queryKey:["public","plans"],queryFn:getPlanos,enabled:!!c.en});
  const source = (c.en ? q.data ?? [] : planos) as typeof planos;
  const grupos = source
    .map((p) => ({ ...p, projetos: p.projetos.filter((x) => (c.orgaos?.includes(p.sigla) ?? false) || c.termos.test(`${x.nome} ${x.descricao}`)) }))
    .filter((p) => p.projetos.length > 0);
  const total = grupos.reduce((s, g) => s + g.projetos.length, 0);
  return (
    <PageLayout>
      <SEO title={`${c.titulo} | APOGESP`} description={c.sub} path={c.path} />
      <PageHero label={field(f, `${c.key}.hero.label`, c.en ? "Our work" : "Atuação")} title={field(f, `${c.key}.hero.titulo`, c.titulo)} subtitle={field(f, `${c.key}.hero.subtitulo`, c.sub)} />
      <section className="py-16 bg-background">
        <div className="container max-w-3xl">
          <FadeIn>
            <CMSMarkdown fields={f} fieldKey={`${c.key}.intro.texto`} fallback={c.intro} />
            <p className="mt-6 text-sm text-muted-foreground">{c.en ? `${total} projects across ${grupos.length} agencies. Based on published institutional work plans.` : `${total} projetos em ${grupos.length} órgãos`}</p>
          </FadeIn>
        </div>
      </section>
      <section className="py-16 bg-muted/30">
        <div className="container max-w-5xl grid gap-6 md:grid-cols-2">
          {grupos.map((g) => (
            <div key={g.sigla} className="h-full border border-border bg-background p-6">
              <p className="text-xs tracking-widest uppercase text-accent">{g.sigla}</p>
              <h2 className="font-display text-xl text-primary mt-1 mb-4">{c.en?t(g.orgao):g.orgao}</h2>
              <ul className="space-y-3">
                {g.projetos.map((p) => (
                  <li key={p.nome}>
                    <p className="font-medium text-foreground">{c.en?t(p.nome):p.nome}</p>
                    <p className="text-sm text-muted-foreground">{c.en?t(p.descricao):p.descricao}{c.en&&!isTranslated(p.descricao)&&<small className="block" lang="en">English translation pending.</small>}</p>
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

const enNota = " The list gathers the initiatives in the current Institutional Work Plans of municipal agencies.";
const enThemes: Record<string, Omit<Cfg, "path" | "key" | "en">> = {
  innovation: { titulo: "Technological Innovation", sub: "Digital transformation, data, information systems and public platforms.", intro: "APPGGs contribute to digital transformation projects, data governance and the development of public platforms." + enNota, termos: /tecnolog|digital|sistema|plataforma|dados|inova|aplicativo|app|software|intelig|automa|portal/i },
  fiscal: { titulo: "Planning, Management and Fiscal Efficiency", sub: "Government targets, spending quality, revenue and process governance.", intro: "APPGGs contribute to planning, target monitoring and the quality of municipal public spending." + enNota, termos: /metas|fiscal|gasto|or[cç]ament|arrecada|d[ií]vida|tribut|planejamento|estrat[eé]g|processos|bonifica|desempenho|custos|financ/i },
  social: { titulo: "Social Policy and Human Rights", sub: "Social assistance, early childhood, inclusion and human rights.", intro: "APPGGs manage policies for the city's most vulnerable populations." + enNota, orgaos: ["SMADS", "SMDHC", "SMPED"], termos: /social|socia|inf[aâ]ncia|crian|direitos|rua|acolhi|defici|vulner|mulher|idos|juventude|racial|viol[eê]ncia|inclus/i },
  urban: { titulo: "Housing, Urban Development and Public Works", sub: "Social housing, land regularization, licensing, public works and city maintenance.", intro: "APPGGs support the management of complex contracts and the territorial coordination of the city." + enNota, orgaos: ["SEHAB", "SMUL", "SIURB", "SMSUB"], termos: /habita|moradia|urban|obra|licencia|fundi[aá]ri|zeladoria|subprefeit|territ|edifica|mobilidade|vi[aá]ri/i },
  partnerships: { titulo: "Privatization, Partnerships and Concessions", sub: "Concessions, PPPs, privatization and partnerships with civil society.", intro: "APPGGs structure and oversee concessions, public-private partnerships and civil society partnerships." + enNota, orgaos: ["SEDP"], termos: /concess|PPP|parceri|desestatiz|privatiz|MROSC|terceiro setor|OSC|conv[eê]nio|contrato|regula/i },
  sustainability: { titulo: "Sustainability", sub: "Environmental commitments, climate policy and public ESG.", intro: "APPGGs coordinate environmental, climate and sustainability initiatives across agencies." + enNota, orgaos: ["SVMA"], termos: /ambient|clim|sustent|verde|res[ií]duo|carbono|energia|[aá]gua|ESG|arboriz/i },
  integrity: { titulo: "Integrity and Anti-corruption", sub: "Prevention, transparency, internal control, auditing and accountability.", intro: "APPGGs strengthen integrity, transparency and internal control in municipal management." + enNota, orgaos: ["CGM"], termos: /integridade|corrup|transpar|controle|auditor|correg|ouvidor|compliance|[eé]tica|riscos/i },
};
export const EnglishThemePage = () => {
  const { theme = "" } = useParams();
  const t = enThemes[theme];
  if (!t) return <NotFound />;
  return <Eixo key={theme} c={{ ...t, key: `en_${theme}`, path: `/en/themes/${theme}`, en: true }} />;
};

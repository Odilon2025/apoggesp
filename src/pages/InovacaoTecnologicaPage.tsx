import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";
import FadeIn from "@/components/FadeIn";
import CMSMarkdown from "@/components/CMSMarkdown";
import SEO from "@/components/SEO";
import { usePageFields } from "@/hooks/useCMS";
import { field } from "@/lib/cms";
import { planos } from "./PlanosAtuacaoPage";

const TERMOS = /digital|tecnolog|dados|sistema|inova|plataforma|intelig|automa|software|aplicativo|\bapp\b|portal|online|eletr[oô]nic|georref|dashboard|painel|LGPD|BI\b|virtual/i;

const grupos = planos
  .map((p) => ({ ...p, projetos: p.projetos.filter((x) => TERMOS.test(`${x.nome} ${x.descricao}`)) }))
  .filter((p) => p.projetos.length > 0);
const total = grupos.reduce((s, g) => s + g.projetos.length, 0);

const InovacaoTecnologicaPage = () => {
  const f = usePageFields("inovacao");
  return (
    <PageLayout>
      <SEO title="Inovação Tecnológica | APOGESP" description="Projetos de transformação digital, dados e inovação com participação de APPGGs na Prefeitura de São Paulo." path="/inovacao-tecnologica" />
      <PageHero
        label={field(f, "inovacao.hero.label", "Atuação")}
        title={field(f, "inovacao.hero.titulo", "Inovação Tecnológica")}
        subtitle={field(f, "inovacao.hero.subtitulo", "Transformação digital, uso de dados e modernização de serviços nos Planos de Atuação Institucional.")}
      />
      <section className="py-16 bg-background">
        <div className="container max-w-3xl">
          <FadeIn>
            <CMSMarkdown fields={f} fieldKey="inovacao.intro.texto" fallback={"APPGGs participam de projetos que levam tecnologia, dados e novos processos à gestão municipal. A lista abaixo reúne as iniciativas de perfil tecnológico previstas nos Planos de Atuação Institucional vigentes."} />
            <p className="mt-6 text-sm text-muted-foreground">{total} projetos em {grupos.length} órgãos</p>
          </FadeIn>
        </div>
      </section>
      <section className="py-16 bg-muted/30">
        <div className="container max-w-5xl grid gap-6 md:grid-cols-2">
          {grupos.map((g) => (
            <FadeIn key={g.sigla}>
              <div className="h-full border border-border bg-background p-6">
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
            </FadeIn>
          ))}
        </div>
      </section>
    </PageLayout>
  );
};
export default InovacaoTecnologicaPage;

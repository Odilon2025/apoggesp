import { useMemo } from "react";
import { ExternalLink } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";
import FadeIn from "@/components/FadeIn";
import SEO from "@/components/SEO";
import { useCMSList } from "@/hooks/useCMS";
import { getEntrevistas } from "@/lib/cms";

interface Entrevista { entrevistado: string; cargo?: string; titulo: string; data: string; resumo?: string; url: string }

const fmt = (d: string) => {
  const t = new Date(`${d}T12:00:00`);
  return isNaN(t.getTime()) ? d : t.toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });
};

const EntrevistasPage = () => {
  const itens = useCMSList<Entrevista>(getEntrevistas, []);
  const ordenados = useMemo(() => [...itens].sort((a, b) => (b.data ?? "").localeCompare(a.data ?? "")), [itens]);

  return (
    <PageLayout>
      <SEO title="Entrevistas | APOGESP" description="Entrevistas com APPGGs sobre gestão pública e a carreira em São Paulo." path="/entrevistas" />
      <PageHero label="Conhecimento" title="Entrevistas" subtitle="Conversas com APPGGs sobre gestão pública e capacidade de Estado." />
      <section className="py-20 md:py-28 bg-card">
        <div className="container max-w-4xl">
          {ordenados.length === 0 ? (
            <p className="text-center text-text-body font-light">Nenhuma entrevista publicada ainda.</p>
          ) : (
            <div className="grid grid-cols-1 gap-px bg-luxury-border">
              {ordenados.map((m, i) => (
                <FadeIn key={`${m.url}-${i}`} delay={Math.min(i, 8) * 0.04}>
                  <a href={m.url} target="_blank" rel="noopener noreferrer" className="group block bg-card p-6 md:p-8 hover:bg-card-hover transition-colors">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.2em] text-gold mb-2">{m.entrevistado}{m.cargo ? ` · ${m.cargo}` : ""} · {fmt(m.data)}</p>
                        <h3 className="text-lg md:text-xl font-display text-foreground group-hover:text-gold transition-colors mb-2">{m.titulo}</h3>
                        {m.resumo && <p className="text-sm font-light text-text-body leading-relaxed">{m.resumo}</p>}
                      </div>
                      <ExternalLink size={18} strokeWidth={1.5} className="shrink-0 mt-1 text-text-caption group-hover:text-gold transition-colors" />
                    </div>
                  </a>
                </FadeIn>
              ))}
            </div>
          )}
        </div>
      </section>
    </PageLayout>
  );
};

export default EntrevistasPage;

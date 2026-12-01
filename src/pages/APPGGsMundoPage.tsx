import { ExternalLink } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";
import FadeIn from "@/components/FadeIn";
import SEO from "@/components/SEO";
import { useCMSList } from "@/hooks/useCMS";
import { getAPPGGsMundo, type APPGGMundo } from "@/lib/cms";

export default function APPGGsMundoPage() {
  const perfis = useCMSList<APPGGMundo>(getAPPGGsMundo, []);
  return (
    <PageLayout>
      <SEO title="APPGGs pelo mundo | APOGESP" description="Trajetórias de profissionais de políticas públicas e gestão governamental no Brasil e no exterior." path="/appggs-pelo-mundo" />
      <PageHero label="Conhecimento" title="APPGGs pelo mundo" subtitle="Trajetórias de políticas públicas e gestão governamental no Brasil e no exterior." />
      <section className="py-16 md:py-24 bg-card">
        <div className="container max-w-6xl">
          {perfis.length === 0 ? <p className="text-text-body text-center">Nenhum perfil publicado ainda.</p> : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
              {perfis.map((p, i) => (
                <FadeIn key={`${p.nome}-${i}`} delay={Math.min(i, 8) * 0.04}>
                  <article className="min-w-0 border-b border-luxury-border pb-8">
                    <figure className="mb-6">
                      <img src={p.foto} alt={p.nome} loading="lazy" className="w-full aspect-[4/5] object-cover bg-secondary" />
                      {p.credito && <figcaption className="text-xs text-text-caption mt-2">Foto: {p.credito}</figcaption>}
                    </figure>
                    <p className="text-xs text-gold mb-2">{p.pais}</p>
                    <h2 className="font-display text-2xl text-foreground break-words">{p.nome}</h2>
                    {p.cargo && <p className="text-sm text-text-body mt-2">{p.cargo}</p>}
                    {p.carreira && <p className="text-xs text-text-caption mt-2">{p.carreira}</p>}
                    <p className="text-sm text-text-body leading-relaxed whitespace-pre-line break-words mt-5">{p.minibio}</p>
                    {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-accent mt-5">Fonte <ExternalLink size={14} /></a>}
                  </article>
                </FadeIn>
              ))}
            </div>
          )}
        </div>
      </section>
    </PageLayout>
  );
}
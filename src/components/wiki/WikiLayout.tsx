import { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";
import SEO from "@/components/SEO";

export default function WikiLayout({ label, titulo, subtitulo, children }: {
  label: string;
  titulo: string;
  subtitulo?: string;
  children: ReactNode;
}) {
  const { pathname } = useLocation();
  return (
    <PageLayout>
      <SEO title={`${titulo} | APOGESP`} description={subtitulo || `${titulo} — conhecimento sobre a carreira APPGG.`} path={pathname} />
      <PageHero label={label} title={titulo} subtitle={subtitulo} />
      {children}
    </PageLayout>
  );
}
import { Link } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { FunctionsHttpError } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import PageLayout from "@/components/PageLayout";
import { Button } from "@/components/ui/button";
import { staleRun } from "../../../supabase/functions/coletar-noticias/rules";
import { AdminGuard } from "./AdminGuard";

function Inner() {
  const qc = useQueryClient();
  const query = useQuery({ queryKey: ["noticias-coleta"], refetchInterval: (q) => q.state.data?.runs.some(r => r.status === "executando" && !staleRun(r.status, r.created_at)) ? 5000 : false,
    queryFn: async () => {
      const [config, runs, count] = await Promise.all([
        supabase.from("noticias_coleta_config").select("pausado,ultimo_erro").eq("id", 1).single(),
        supabase.from("noticias_coleta_execucoes").select("id,dia,status,descobertos,extraidos,rascunhos,erro,created_at").order("created_at", { ascending: false }).limit(15),
        supabase.from("noticias_coleta_nomes").select("id", { count: "exact", head: true }),
      ]);
      if (config.error || runs.error || count.error) throw config.error || runs.error || count.error;
      return { config: config.data, runs: runs.data, count: count.count };
    },
  });
  const action = useMutation({ mutationFn: async (action: "run" | "pause" | "resume") => {
    const { data, error } = await supabase.functions.invoke("coletar-noticias", { body: { action } });
    if (error) {
      if (error instanceof FunctionsHttpError) { const detail = await error.context.json().catch(() => null); throw new Error(detail?.error || "Não foi possível executar a ação."); }
      throw error;
    }
    return data as { message: string };
  }, onSuccess: () => { qc.invalidateQueries({ queryKey: ["noticias-coleta"] }); qc.invalidateQueries({ queryKey: ["noticias"] }); } });
  const names = useQuery({ queryKey: ["noticias-coleta-nomes"], queryFn: async () => {
    const { data, error } = await supabase.from("noticias_coleta_nomes").select("nome,orgao").order("id").limit(195);
    if (error) throw error; return data;
  } });
  return <section className="py-16 min-h-screen bg-card"><div className="container max-w-5xl space-y-8">
    <Link to="/admin/noticias" className="text-sm text-accent">Voltar às notícias</Link>
    <h1 className="font-display text-3xl">Coleta de notícias</h1>
    <p className="text-text-body text-sm">Cinco nomes por dia em rodízio, além de buscas pela carreira em prefeitura.sp.gov.br. Até duas redações com IA por dia, sempre como rascunho. Sem fotos e sem publicação automática.</p>
    <p className="text-sm text-text-caption">A rotina consulta uma vez por dia. Buscas dependem da indexação e não garantem cobertura de todas as páginas. A busca usa Firecrawl; a leitura das páginas não usa IA. Coleta, IA e Lovable Cloud têm consumo recorrente.</p>
    {query.isPending && <p>Carregando coleta…</p>}
    {query.isError && <p role="alert">Não foi possível carregar a coleta.</p>}
    {query.data && <>
      <p className="text-sm">{query.data.config.pausado ? "Coleta pausada" : "Coleta ativa"} · {query.data.count} nomes · ciclo de {Math.ceil((query.data.count || 0) / 5)} dias</p>
      {query.data.config.ultimo_erro && <p role="alert" className="text-destructive">{query.data.config.ultimo_erro}</p>}
      <div className="flex gap-3 flex-wrap">
        <Button disabled={action.isPending || query.data.config.pausado || query.data.runs.some(r => r.status === "executando" && !staleRun(r.status, r.created_at))} onClick={() => action.mutate("run")}>Executar agora</Button>
        <Button variant="outline" disabled={action.isPending} onClick={() => action.mutate(query.data.config.pausado ? "resume" : "pause")}>{query.data.config.pausado ? "Retomar coleta" : "Pausar coleta"}</Button>
        <Button variant="outline" onClick={() => qc.invalidateQueries({ queryKey: ["noticias-coleta"] })}>Atualizar histórico</Button>
      </div>
      <p className="text-xs text-text-caption">Executar agora usa a rodada do dia; não cria uma rodada extra. Uma falha pausa a rotina para evitar gastos repetidos.</p>
      <h2 className="font-display text-xl">Histórico de coletas</h2>
      {!query.data.runs.length && <p className="text-sm">Nenhuma coleta realizada.</p>}
      <div className="space-y-3">{query.data.runs.map(r => <div key={r.id} className="border border-luxury-border p-4 text-sm">
        <p>{r.dia} · {r.status === "concluido" ? "Concluída" : r.status === "executando" ? "Em execução" : "Falhou"}</p>
        <p className="text-text-caption">{r.descobertos} fontes encontradas · {r.extraidos} leituras tentadas · {r.rascunhos} rascunhos</p>
        {staleRun(r.status, r.created_at) && <p className="text-destructive">Coleta interrompida. Pause e retome para liberar a próxima rodada, sem repetir a geração.</p>}
        {r.erro && <p className="text-destructive">{r.erro}</p>}
      </div>)}</div>
    </>}
    {action.isError && <p role="alert" className="text-destructive">{action.error.message}</p>}
    {action.data && <p role="status">{action.data.message}</p>}
    <details className="border border-luxury-border p-5"><summary className="cursor-pointer text-sm">Nomes e órgãos acompanhados (somente editores)</summary>
      {names.isPending && <p>Carregando nomes…</p>}{names.isError && <p>Não foi possível carregar os nomes.</p>}
      <ul className="mt-4 space-y-1 text-sm text-text-body">{names.data?.map(n => <li key={n.nome}>{n.nome} — {n.orgao}</li>)}</ul>
    </details>
  </div></section>;
}
export default function NoticiasColetaPage() { return <PageLayout><AdminGuard><Inner /></AdminGuard></PageLayout>; }
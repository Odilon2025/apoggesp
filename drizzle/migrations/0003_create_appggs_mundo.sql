CREATE TABLE public.appggs_mundo (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ordem integer NOT NULL DEFAULT 0,
  publicado boolean NOT NULL DEFAULT false,
  deletado boolean NOT NULL DEFAULT false,
  dados_publicado jsonb,
  dados_rascunho jsonb,
  tem_rascunho boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  updated_by text
);
GRANT SELECT (id, ordem, publicado, deletado, dados_publicado) ON public.appggs_mundo TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.appggs_mundo TO authenticated;
GRANT ALL ON public.appggs_mundo TO service_role;
ALTER TABLE public.appggs_mundo ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public reads published profiles" ON public.appggs_mundo FOR SELECT TO anon USING (publicado AND NOT deletado AND dados_publicado IS NOT NULL);
CREATE POLICY "Authenticated reads profiles" ON public.appggs_mundo FOR SELECT TO authenticated USING ((publicado AND NOT deletado AND dados_publicado IS NOT NULL) OR (select public.is_editor((auth.jwt() ->> 'email'))));
CREATE POLICY "Editors create profiles" ON public.appggs_mundo FOR INSERT TO authenticated WITH CHECK ((select public.is_editor((auth.jwt() ->> 'email'))));
CREATE POLICY "Editors update profiles" ON public.appggs_mundo FOR UPDATE TO authenticated USING ((select public.is_editor((auth.jwt() ->> 'email')))) WITH CHECK ((select public.is_editor((auth.jwt() ->> 'email'))));
CREATE POLICY "Editors delete profiles" ON public.appggs_mundo FOR DELETE TO authenticated USING ((select public.is_editor((auth.jwt() ->> 'email'))));
CREATE TRIGGER trg_appggs_mundo_updated BEFORE UPDATE ON public.appggs_mundo FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE OR REPLACE FUNCTION public.publish_cms_all(_table text)
 RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
BEGIN
  IF NOT public.is_editor((auth.jwt() ->> 'email')) THEN
    RAISE EXCEPTION 'acesso negado' USING ERRCODE = 'P0001';
  END IF;
  IF _table NOT IN (
    'cronologia_itens','atos_normativos_itens','planos_itens','publicacoes_itens',
    'atuacao_destaques','casos_atuacao','observatorio_indicadores','observatorio_categorias',
    'associado_avisos','biblioteca_itens','valorizacao_acoes','grupos_trabalho','transparencia_itens',
    'wiki_verbetes','links_uteis_itens','jurisprudencia_itens','atlas_carreiras','clipping_itens','entrevistas_itens','appggs_mundo'
  ) THEN
    RAISE EXCEPTION 'tabela invalida' USING ERRCODE = 'P0001';
  END IF;
  EXECUTE format($f$
    UPDATE public.%I SET dados_publicado = coalesce(dados_rascunho, dados_publicado),
        dados_rascunho = null, tem_rascunho = false WHERE tem_rascunho = true
  $f$, _table);
END;
$function$;
CREATE OR REPLACE FUNCTION public.publish_cms_item(_table text, _id uuid)
 RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
BEGIN
  IF NOT public.is_editor((auth.jwt() ->> 'email')) THEN
    RAISE EXCEPTION 'acesso negado' USING ERRCODE = 'P0001';
  END IF;
  IF _table NOT IN (
    'cronologia_itens','atos_normativos_itens','planos_itens','publicacoes_itens',
    'atuacao_destaques','casos_atuacao','observatorio_indicadores','observatorio_categorias',
    'associado_avisos','biblioteca_itens','valorizacao_acoes','grupos_trabalho','transparencia_itens',
    'wiki_verbetes','links_uteis_itens','jurisprudencia_itens','atlas_carreiras','clipping_itens','entrevistas_itens','appggs_mundo'
  ) THEN
    RAISE EXCEPTION 'tabela invalida' USING ERRCODE = 'P0001';
  END IF;
  EXECUTE format($f$
    UPDATE public.%I SET dados_publicado = coalesce(dados_rascunho, dados_publicado),
        dados_rascunho = null, tem_rascunho = false WHERE id = $1
  $f$, _table) USING _id;
END;
$function$;
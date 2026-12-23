CREATE OR REPLACE FUNCTION public.iniciar_coleta_noticias() RETURNS jsonb LANGUAGE plpgsql SECURITY INVOKER SET search_path=public AS $$
DECLARE c public.noticias_coleta_config; rid uuid; lote jsonb; ultimo bigint;
BEGIN
 SELECT * INTO c FROM public.noticias_coleta_config WHERE id=1 FOR UPDATE;
 UPDATE public.noticias_coleta_execucoes SET status='falhou',erro='Execução interrompida. Confira os resultados antes de retomar.',finished_at=now() WHERE status='executando' AND created_at < now()-interval '15 minutes';
 IF FOUND THEN UPDATE public.noticias_coleta_config SET pausado=true,ultimo_erro='Execução interrompida. Confira os resultados antes de retomar.' WHERE id=1; RETURN jsonb_build_object('skip','Coleta interrompida e pausada; confira os resultados antes de retomar'); END IF;
 IF c.pausado THEN RETURN jsonb_build_object('skip','Coleta pausada'); END IF;
 IF EXISTS(SELECT 1 FROM public.noticias_coleta_execucoes WHERE status='executando') THEN RETURN jsonb_build_object('skip','Já existe uma coleta em execução'); END IF;
 INSERT INTO public.noticias_coleta_execucoes(dia) VALUES((now() AT TIME ZONE 'America/Sao_Paulo')::date) ON CONFLICT(dia) DO NOTHING RETURNING id INTO rid;
 IF rid IS NULL THEN RETURN jsonb_build_object('skip','A rodada de hoje já foi realizada'); END IF;
 SELECT jsonb_agg(to_jsonb(n) ORDER BY rodada,id), (array_agg(id ORDER BY rodada DESC,id DESC))[1] INTO lote,ultimo FROM (SELECT *,CASE WHEN id>c.cursor_id THEN 0 ELSE 1 END AS rodada FROM public.noticias_coleta_nomes ORDER BY rodada,id LIMIT 5)n;
 UPDATE public.noticias_coleta_config SET cursor_id=coalesce(ultimo,c.cursor_id),updated_at=now() WHERE id=1;
 UPDATE public.noticias_coleta_execucoes SET nomes=coalesce(lote,'[]') WHERE id=rid;
 RETURN jsonb_build_object('id',rid,'nomes',coalesce(lote,'[]'));
END $$;
CREATE FUNCTION public.retomar_coleta_noticias() RETURNS void LANGUAGE plpgsql SECURITY INVOKER SET search_path=public AS $$
BEGIN
 PERFORM 1 FROM public.noticias_coleta_config WHERE id=1 FOR UPDATE;
 IF EXISTS(SELECT 1 FROM public.noticias_coleta_execucoes WHERE status='executando' AND created_at>=now()-interval '15 minutes') THEN RAISE EXCEPTION 'Aguarde a coleta atual terminar'; END IF;
 UPDATE public.noticias_coleta_execucoes SET status='falhou',erro='Execução interrompida; resultados preservados, sem repetir geração.',finished_at=now() WHERE status='executando';
 UPDATE public.noticias_coleta_config SET pausado=false,ultimo_erro=null,updated_at=now() WHERE id=1;
END $$;
REVOKE ALL ON FUNCTION public.retomar_coleta_noticias() FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.retomar_coleta_noticias() TO service_role;
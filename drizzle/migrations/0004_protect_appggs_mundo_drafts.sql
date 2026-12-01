REVOKE SELECT ON public.appggs_mundo FROM anon;
GRANT SELECT (id, ordem, publicado, deletado, dados_publicado) ON public.appggs_mundo TO anon;
ALTER POLICY "Authenticated reads profiles" ON public.appggs_mundo USING ((publicado AND NOT deletado AND dados_publicado IS NOT NULL) OR (select public.is_editor(((select auth.jwt()) ->> 'email'))));
ALTER POLICY "Editors create profiles" ON public.appggs_mundo WITH CHECK ((select public.is_editor(((select auth.jwt()) ->> 'email'))));
ALTER POLICY "Editors update profiles" ON public.appggs_mundo USING ((select public.is_editor(((select auth.jwt()) ->> 'email')))) WITH CHECK ((select public.is_editor(((select auth.jwt()) ->> 'email'))));
ALTER POLICY "Editors delete profiles" ON public.appggs_mundo USING ((select public.is_editor(((select auth.jwt()) ->> 'email'))));
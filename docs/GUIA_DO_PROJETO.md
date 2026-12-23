# Guia de orientação — Site APOGESP

**Referência:** repositório `Odilon2025/apoggesp`, ramo `main`, inspeção em 23/12/2026. Este documento é um mapa de navegação para agentes e colaboradores; **não substitui** `AGENTS.md`, a memória `.lovable/memory/index.md` ou as políticas efetivas do banco.

## 1. Finalidade e critérios editoriais

Portal da Associação dos Analistas de Políticas Públicas e Gestão Governamental do Município de São Paulo (APOGESP), entidade **independente da Prefeitura**. Apresenta a carreira, sua atuação institucional, publicações, projetos e iniciativas associativas.

- Linguagem técnica, institucional, concisa e verificável; evitar propaganda, tom sindical e protagonismo individual exagerado.
- Ao atribuir resultados, demonstrar a **contribuição específica** dos APPGGs e reconhecer as demais equipes, órgãos, parceiros e lideranças. Não transformar participação em autoria ou liderança sem evidência.
- Para projetos estratégicos, diferenciar valor previsto, contratado, executado e impacto efetivamente comprovado. Preservar links oficiais, datas, nomes e autoria; não inventar cifras ou resultados.
- Evitar duplicatas; corrigir dados apenas com fontes verificáveis. Distinguir conteúdo publicado, rascunho e fallback local.

## 2. Arquitetura identificada no código

- **Frontend:** React 18 + TypeScript + Vite 5; React Router 6; Tailwind CSS 3 + shadcn/ui/Radix; TanStack Query; Recharts, D3, React Simple Maps e Framer Motion.
- **Backend e identidade:** cliente Supabase em `src/integrations/supabase/client.ts`, autenticação em `src/hooks/useAuth.tsx`, banco e migrações em `supabase/migrations/`, funções de borda em `supabase/functions/`. Projeto foi desenvolvido com Lovable/Lovable Cloud.
- **CMS:** `src/lib/cms.ts` implementa leitura dos campos `page_fields_publicos`, coleções de itens publicados e `snapshot_carreira`. `src/hooks/useCMS.ts` fornece hooks com fallback. Muitos conteúdos combinam banco publicado e dados estáticos em `src/data/`.
- **Permissões:** `src/pages/admin/AdminGuard.tsx` exige login e verifica a função `is_editor`; isso é apenas proteção da interface. A autorização real deve continuar sendo aplicada por RLS e funções/procedimentos do banco.
- **UI e navegação:** `src/App.tsx` é o inventário canônico de rotas; `src/components/SiteHeader.tsx`, `SiteFooter.tsx`, `PageLayout.tsx`, `PageHero.tsx` e `SEO.tsx` concentram estrutura visual.
- **MCP:** integrações em `src/lib/mcp/` e função `supabase/functions/mcp/`; não expor dados internos em ferramentas públicas.

## 3. Mapa funcional e arquivos de entrada

| Módulo | Rota principal | Arquivo ou ponto de entrada |
|---|---|---|
| Início | `/` | `src/pages/Index.tsx` |
| A carreira, atlas e indicadores | `/carreira` | `src/pages/CarreiraPage.tsx`; `src/components/CarreiraDashboard.tsx`; `src/components/AtlasMapa.tsx` |
| Resultados / projetos e casos de atuação | `/resultados` | `src/pages/AtuacaoPage.tsx`; coleção `casos_atuacao`; `/atuacao` redireciona |
| Eixos temáticos | `/planejamento-gestao-fiscal`, `/politicas-sociais`, `/habitacao-urbanismo-obras`, `/desestatizacao-parcerias` | `src/pages/EixosTematicosPages.tsx` |
| Publicações e notícias | `/publicacoes`, `/noticias`, `/noticias/:slug` | `src/pages/PublicacoesPage.tsx`, `NoticiasPage.tsx`, `NoticiaDetalhePage.tsx` |
| Associação e contato | `/apogesp`, `/contato` | `src/pages/ApogespPage.tsx`, `ContatoPage.tsx` |
| Área do associado | `/area-associado` e subrotas | `src/pages/AreaAssociadoPage.tsx`; `src/pages/area-associado/` |
| Wiki pública | `/wiki`, `/wiki/:slug` | `src/pages/area-associado/WikiPage.tsx`; redirecionamento legado em `src/components/wiki/WikiLegacyRedirect.tsx` |
| Observatórios e campanhas | `/observatorio-evasoes`, `/observatorio-estagio-probatorio`, `/campanha-salarial`, `/campanha-nomeacao` | páginas homônimas em `src/pages/` |
| Painel editorial | `/admin`, `/admin/conteudo`, `/admin/dados/:tabela`, `/admin/noticias` | `src/pages/admin/`, incluindo `cmsSchemas.ts` |
| Inglês | `/en`, `/en/:section`, `/en/themes/:theme` | `src/pages/EnglishPage.tsx`, `EnglishSectionPage.tsx`, `EixosTematicosPages.tsx` |

Outras páginas públicas: diversidade, sustentabilidade, inovação tecnológica, planos de atuação e ambientais, integridade, links úteis, clipping, entrevistas, APPGGs pelo mundo e órgãos/lotação. Conferir `src/App.tsx` antes de acrescentar páginas.

## 4. Onde e como atualizar conteúdo

1. **Texto curto de seção:** identificar a chave e a página em `usePageFields`/`field`; atualizar pelo editor `/admin/conteudo/:pagina` quando aplicável. O fallback codificado na página **não garante alteração no site** se existir valor publicado no CMS.
2. **Projetos estratégicos:** `AtuacaoPage.tsx` consome `getCasosAtuacao()` (coleção `casos_atuacao`). A página também possui `casosFallback`. Antes de atualizar, conferir registros publicados no banco, esquema do editor, campos `titulo`, `area`, `contexto`, `atuacao` e `resultados`. Preservar o conjunto existente; deduplicar por identificação substantiva, não apenas por título.
3. **Dados da carreira:** `snapshot_carreira` no CMS, `src/data/snapshot.json` como fallback e gerador em `scripts/gerar-snapshot.ts`. Informar mês/ano de referência, universo, critérios e fontes. Evitar divergências silenciosas entre as versões.
4. **Notícias:** coleção e editor existentes; função `supabase/functions/coletar-noticias/` e migrações relacionadas. A coleta produz rascunhos para revisão, conforme `.lovable/plan.md`; não pressupor que o agendamento esteja efetivamente ativo sem conferi-lo.
5. **Páginas novas:** primeiro avaliar componentes e tabelas existentes; evitar novo banco, serviço ou sistema de autorização quando o CMS atual comportar a necessidade.

## 5. Segurança e publicação

- Ler também `AGENTS.md`: regras específicas de wiki pública, bucket de imagens de editor, publicação CMS com `SECURITY INVOKER` e coleta de notícias.
- Preservar distinção `dados_rascunho`/`dados_publicado`, `publicado` e `deletado`; jamais tornar dados em revisão visíveis a visitantes por atalhos de consulta.
- Inspecionar RLS, políticas, funções e migrações antes de qualquer mudança de acesso; autenticação na página não substitui controle no backend.
- Não copiar valores de `.env`, tokens ou dados pessoais em documentação, commits ou respostas; observar que a presença de `.env` no repositório merece revisão independente de exposição de segredos.
- Alterações de esquema precisam de migração revisável e compatibilidade com editor, leitores públicos e fallback.
- O site tem mecanismo próprio de publicação/deploy via Lovable; **commit não comprova publicação em produção**.

## 6. Identidade visual e experiência

A memória existente descreve estética *quiet luxury*: azul-marinho, dourado, off-white, títulos Playfair Display, corpo Inter e linhas precisas. Reutilizar componentes, hierarquia, navegação e padrões de acessibilidade/responsividade, evitando páginas estilisticamente desconectadas. O conteúdo é institucional e deve permanecer facilmente legível e pesquisável.

## 7. Fluxo para qualquer próxima tarefa

1. Localizar rota em `src/App.tsx`, tela, hooks, fonte de dados, editor e eventual migração.
2. Confirmar se o **dado efetivamente publicado** reside no CMS, em fallback estático ou em ambos; verificar o estado atual, não presumir pelo código.
3. Delimitar alteração mínima, mantendo rotas, IDs, registros existentes e permissões.
4. Para conteúdo institucional, registrar fontes e atribuição correta; para indicadores, conferir período e denominador; para projetos, preservar evidências e valores.
5. Rodar, quando disponível, `npm run lint`, `npm run test` e `npm run build`; conferir responsividade e comportamento de dados ausentes. Alguns erros preexistentes podem existir e devem ser distinguidos dos novos.
6. Verificar implantação/publicação separadamente e registrar arquivos modificados, resultados de testes e limitações.

## 8. Fontes de verdade e advertências

- Código e rotas: `src/App.tsx`, componentes, páginas e hooks.
- Dados **publicados em produção**: consultar Supabase/Lovable Cloud com permissões apropriadas; os arquivos locais podem estar defasados.
- Estrutura relacional e políticas: `supabase/migrations/` (e `drizzle/migrations/`, verificar a responsabilidade de cada conjunto antes de mexer).
- Histórico de decisões: `.lovable/memory/index.md`, `.lovable/plan.md`, `roadmap.md` e `AGENTS.md`.
- O `README.md` ainda contém placeholders genéricos do Lovable; não usá-lo como documentação completa de implantação.
- Este guia é uma leitura estática do repositório nesta data; não equivale a auditoria de segurança, validação de banco em produção ou teste funcional.

**Regra síntese:** reutilizar o que já existe, corrigir com base em evidência e não aumentar complexidade sem necessidade demonstrada.

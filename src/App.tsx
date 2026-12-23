import { PlanejamentoFiscalPage, PoliticasSociaisPage, HabitacaoUrbanismoPage, ParceriasConcessoesPage, EnglishThemePage } from "./pages/EixosTematicosPages";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import Index from "./pages/Index";
import EnglishPage from "./pages/EnglishPage";
import { EnglishNews, EnglishWiki, EnglishPublications, EnglishLinks, EnglishWorld, EnglishClipping, EnglishInterviews } from "./pages/EnglishResourcesPage";
import { EnglishResults, EnglishPlans } from "./pages/EnglishPortfolioPage";
import EnglishAssignmentsPage from "./pages/EnglishAssignmentsPage";
import { EnglishLegalFramework, EnglishAtlas, EnglishAttrition, EnglishProbation, EnglishDiversity, EnglishAppointments, EnglishRecognition } from "./pages/EnglishInstitutionalPages";
import EnglishSectionPage from "./pages/EnglishSectionPage";
import CarreiraPage from "./pages/CarreiraPage";
import AtuacaoPage from "./pages/AtuacaoPage";
import PublicacoesPage from "./pages/PublicacoesPage";
import ApogespPage from "./pages/ApogespPage";
import ContatoPage from "./pages/ContatoPage";
import AreaAssociadoPage from "./pages/AreaAssociadoPage";
import BibliotecaPage from "./pages/area-associado/BibliotecaPage";
import WikiPage from "./pages/area-associado/WikiPage";
import WikiVerbetePage from "./pages/area-associado/WikiVerbetePage";
import WikiLegacyRedirect from "@/components/wiki/WikiLegacyRedirect";
import ValorizacaoPage from "./pages/area-associado/ValorizacaoPage";
import GruposPage from "./pages/area-associado/GruposPage";
import TransparenciaPage from "./pages/area-associado/TransparenciaPage";
import VotacoesPage from "./pages/area-associado/VotacoesPage";
import DiversidadePage from "./pages/DiversidadePage";
import SustentabilidadePage from "./pages/SustentabilidadePage";
import InovacaoTecnologicaPage from "./pages/InovacaoTecnologicaPage";
import CampanhaSalarialPage from "./pages/CampanhaSalarialPage";
import CampanhaNomeacaoPage from "./pages/CampanhaNomeacaoPage";
import PlanosAtuacaoPage from "./pages/PlanosAtuacaoPage";
import PlanosAmbientaisPage from "./pages/PlanosAmbientaisPage";
import IntegridadePage from "./pages/IntegridadePage";
import ObservatorioEvasoesPage from "./pages/ObservatorioEvasoesPage";
import ObservatorioEstagioProbatorioPage from "./pages/ObservatorioEstagioProbatorioPage";

import LinksUteisPage from "./pages/LinksUteisPage";
import ClippingPage from "./pages/ClippingPage";
import EntrevistasPage from "./pages/EntrevistasPage";
import APPGGsMundoPage from "./pages/APPGGsMundoPage";
import OrgaosLotacoesPage from "./pages/OrgaosLotacoesPage";
import NoticiasPage from "./pages/NoticiasPage";
import NoticiaDetalhePage from "./pages/NoticiaDetalhePage";
import NoticiasAdminPage from "./pages/admin/NoticiasAdminPage";
import NoticiasColetaPage from "./pages/admin/NoticiasColetaPage";
import NoticiaEditorPage from "./pages/admin/NoticiaEditorPage";
import AdminHubPage from "./pages/admin/AdminHubPage";
import ConteudoListPage from "./pages/admin/ConteudoListPage";
import ConteudoEditorPage from "./pages/admin/ConteudoEditorPage";
import DadosCRUDPage from "./pages/admin/DadosCRUDPage";
import SnapshotEditorPage from "./pages/admin/SnapshotEditorPage";
import RevisoesPendentesPage from "./pages/admin/RevisoesPendentesPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import LoginPage from "./pages/LoginPage";
import OAuthConsentPage from "./pages/OAuthConsentPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/en" element={<EnglishPage />} />
          <Route path="/en/results" element={<EnglishResults />} />
          <Route path="/en/work" element={<EnglishPlans />} />
          <Route path="/en/environmental-plans" element={<EnglishPlans environmental />} />
          <Route path="/en/assignments" element={<EnglishAssignmentsPage />} />
          <Route path="/en/legal-framework" element={<EnglishLegalFramework />} />
          <Route path="/en/career-atlas" element={<EnglishAtlas />} />
          <Route path="/en/attrition" element={<EnglishAttrition />} />
          <Route path="/en/probation" element={<EnglishProbation />} />
          <Route path="/en/diversity" element={<EnglishDiversity />} />
          <Route path="/en/appointments" element={<EnglishAppointments />} />
          <Route path="/en/priorities" element={<EnglishRecognition />} />
          <Route path="/en/:section" element={<EnglishSectionPage />} />
          <Route path="/en/news" element={<EnglishNews />} />
          <Route path="/en/news/:slug" element={<EnglishNews />} />
          <Route path="/en/wiki" element={<EnglishWiki />} />
          <Route path="/en/wiki/:slug" element={<EnglishWiki />} />
          <Route path="/en/publications" element={<EnglishPublications />} />
          <Route path="/en/useful-links" element={<EnglishLinks />} />
          <Route path="/en/around-the-world" element={<EnglishWorld />} />
          <Route path="/en/clipping" element={<EnglishClipping />} />
          <Route path="/en/interviews" element={<EnglishInterviews />} />
          <Route path="/en/themes/:theme" element={<EnglishThemePage />} />
          <Route path="/carreira" element={<CarreiraPage />} />
          <Route path="/resultados" element={<AtuacaoPage />} />
          <Route path="/atuacao" element={<Navigate to="/resultados" replace />} />
          <Route path="/publicacoes" element={<PublicacoesPage />} />
          <Route path="/apogesp" element={<ApogespPage />} />
          <Route path="/contato" element={<ContatoPage />} />
          <Route path="/diversidade" element={<DiversidadePage />} />
          <Route path="/sustentabilidade" element={<SustentabilidadePage />} />
          <Route path="/inovacao-tecnologica" element={<InovacaoTecnologicaPage />} />
          <Route path="/planejamento-gestao-fiscal" element={<PlanejamentoFiscalPage />} />
          <Route path="/politicas-sociais" element={<PoliticasSociaisPage />} />
          <Route path="/habitacao-urbanismo-obras" element={<HabitacaoUrbanismoPage />} />
          <Route path="/desestatizacao-parcerias" element={<ParceriasConcessoesPage />} />
          <Route path="/area-associado" element={<AreaAssociadoPage />} />
          <Route path="/area-associado/biblioteca" element={<BibliotecaPage />} />
          <Route path="/wiki" element={<WikiPage />} />
          <Route path="/wiki/:slug" element={<WikiVerbetePage />} />
          <Route path="/area-associado/wiki" element={<WikiLegacyRedirect />} />
          <Route path="/area-associado/wiki/:slug" element={<WikiLegacyRedirect />} />
          <Route path="/area-associado/valorizacao" element={<ValorizacaoPage />} />
          <Route path="/area-associado/grupos" element={<GruposPage />} />
          <Route path="/area-associado/transparencia" element={<TransparenciaPage />} />
          <Route path="/area-associado/votacoes" element={<VotacoesPage />} />

          <Route path="/campanha-salarial" element={<CampanhaSalarialPage />} />
          <Route path="/campanha-nomeacao" element={<CampanhaNomeacaoPage />} />
          <Route path="/planos-atuacao" element={<PlanosAtuacaoPage />} />
          <Route path="/integridade" element={<IntegridadePage />} />
          <Route path="/planos-ambientais" element={<PlanosAmbientaisPage />} />
            <Route path="/observatorio-evasoes" element={<ObservatorioEvasoesPage />} />
            <Route path="/observatorio-estagio-probatorio" element={<ObservatorioEstagioProbatorioPage />} />

            <Route path="/links-uteis" element={<LinksUteisPage />} />
            <Route path="/clipping" element={<ClippingPage />} />
            <Route path="/entrevistas" element={<EntrevistasPage />} />
            <Route path="/appggs-pelo-mundo" element={<APPGGsMundoPage />} />
            <Route path="/orgaos-lotacoes" element={<OrgaosLotacoesPage />} />

            <Route path="/noticias" element={<NoticiasPage />} />
          <Route path="/noticias/:slug" element={<NoticiaDetalhePage />} />
          <Route path="/admin" element={<AdminHubPage />} />
          <Route path="/admin/noticias" element={<NoticiasAdminPage />} />
          <Route path="/admin/noticias/coleta" element={<NoticiasColetaPage />} />
          <Route path="/admin/noticias/nova" element={<NoticiaEditorPage />} />
          <Route path="/admin/noticias/:id" element={<NoticiaEditorPage />} />
          <Route path="/admin/conteudo" element={<ConteudoListPage />} />
          <Route path="/admin/conteudo/:pagina" element={<ConteudoEditorPage />} />
          <Route path="/admin/dados/snapshot_carreira" element={<SnapshotEditorPage />} />
          <Route path="/admin/dados/:tabela" element={<DadosCRUDPage />} />
          <Route path="/admin/revisoes" element={<RevisoesPendentesPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/.lovable/oauth/consent" element={<OAuthConsentPage />} />
          <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

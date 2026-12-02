import { useState } from "react";
import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import FadeIn from "@/components/FadeIn";
import { usePageFields, useCMSList } from "@/hooks/useCMS";
import { field, getPlanos } from "@/lib/cms";
import { Building2, ChevronDown, ChevronUp, Target, Users } from "lucide-react";
import { snapshot } from "@/data/snapshot";
import SEO from "@/components/SEO";

// Mapeia a sigla do PAI para a sigla usada no snapshot mensal da Prefeitura.
// Sub-unidades vinculadas à SGM (SECLIMA, SEDP, SEPE, SERI) não aparecem
// segregadas na folha — ficam contabilizadas dentro de SGM.
const SIGLA_SNAPSHOT: Record<string, string> = {
  "Casa Civil": "CASA CIVIL",
  SECLIMA: "SGM",
  SEDP: "SGM",
  SEPE: "SGM",
  SERI: "SGM",
};

const appggsAtuaisPorSigla = (sigla: string): number | null => {
  const key = SIGLA_SNAPSHOT[sigla] ?? sigla.toUpperCase();
  const o = snapshot.orgaos.find((x) => x.sigla === key);
  return o ? o.n : null;
};

interface Projeto {
  nome: string;
  descricao: string;
}

interface PlanoAtuacao {
  sigla: string;
  orgao: string;
  descricao: string;
  vigencia: string;
  appggsNecessarios: number;
  projetos: Projeto[];
  destaques: string[];
}

export const planos: PlanoAtuacao[] = [
  {
    sigla: "CGM",
    orgao: "Controladoria Geral do Município",
    descricao:
      "Órgão central do Sistema de Controle Interno, atuando no combate à corrupção, promoção da transparência, proteção de dados pessoais e fortalecimento da cultura de integridade na administração pública municipal.",
    vigencia: "24 meses",
    appggsNecessarios: 7,
    projetos: [
      { nome: "Programa de Integridade e Boas Práticas", descricao: "Implementação e consolidação do PIBP nos órgãos da PMSP, fortalecendo mecanismos preventivos de integridade." },
      { nome: "Governança em Privacidade e Proteção de Dados", descricao: "Consolidação de diretrizes para adequação à LGPD, com capacitação de agentes públicos e suporte técnico." },
      { nome: "Gestão do Sistema de Ouvidorias", descricao: "Fortalecimento do sistema de ouvidorias, reestruturação do Fórum de Ouvidorias Setoriais e ampliação das redes LAI e RENOUV." },
      { nome: "Planejamento e Gestão Estratégica da CGM", descricao: "Estruturação e monitoramento do planejamento institucional com metas, indicadores e mecanismos de avaliação." },
      { nome: "Projeto Estudantes em Ação", descricao: "Engajamento de estudantes em atividades de controle social e educação para a integridade." },
      { nome: "Modelo de Capacidade de Auditoria Interna", descricao: "Elevação da qualidade técnica das auditorias com padronização metodológica e alinhamento às melhores práticas." },
      { nome: "Governança dos Procedimentos Correcionais", descricao: "Padronização e fortalecimento da gestão dos processos correcionais." },
      { nome: "Acreditação, Integridade e Qualidade", descricao: "Consolidação do selo de acreditação e dos padrões de integridade e qualidade na administração municipal." },
      { nome: "Comitê de Acreditação em Governança para Estatais", descricao: "Estruturação do comitê e dos critérios de governança aplicáveis às empresas estatais municipais." },
      { nome: "Mapeamento Normativo de Escolas de Governo", descricao: "Levantamento e sistematização das normas que regem as escolas de governo do município." },
      { nome: "Conflito de Interesses", descricao: "Aprimoramento dos fluxos de prevenção, análise e tratamento de conflitos de interesses." },
      { nome: "Temporalidade dos Arquivos e Dados Abertos", descricao: "Revisão da tabela de temporalidade documental e ampliação da política de dados abertos." },
    ],
    destaques: ["Controle interno", "LGPD", "Transparência", "Integridade"],
  },
  {
    sigla: "SEGES",
    orgao: "Secretaria Municipal de Gestão",
    descricao:
      "Responsável pela modernização administrativa e inovação na PMSP, atuando em gestão de pessoas, desenvolvimento institucional, suprimentos, gestão documental, parcerias com o terceiro setor e gestão da frota veicular.",
    vigencia: "24 meses (jan/2026 – jan/2028)",
    appggsNecessarios: 22,
    projetos: [
      { nome: "Sistema de Informações Organizacionais", descricao: "Implantação de sistema para gestão da estrutura organizacional da PMSP." },
      { nome: "Recadastramento Digital", descricao: "Modernização do processo de recadastramento de servidores." },
      { nome: "Modernização do Sistema de Gestão de Pessoas", descricao: "Atualização dos sistemas e processos de RH da Prefeitura." },
      { nome: "Núcleo de Inteligência de Dados de Pessoal", descricao: "Criação de capacidade analítica para decisões baseadas em dados sobre a força de trabalho." },
      { nome: "Bonificação por Resultados", descricao: "Estruturação de metas específicas para o programa de bonificação." },
      { nome: "Política de Movimentação de Servidores", descricao: "Desenvolvimento de política integrada de movimentação e alocação." },
      { nome: "DOC Sampa: Gestão Documental", descricao: "Modernização da gestão documental e do Arquivo Público Municipal." },
      { nome: "Portal e Sistema de Parcerias", descricao: "Aprimoramento da gestão de parcerias com o terceiro setor." },
      { nome: "Gestão do Patrimônio Imobiliário", descricao: "Sistema de informações georreferenciadas para gestão do patrimônio." },
      { nome: "Modernização e Inovação Tecnológica", descricao: "Projetos transversais de transformação digital e inovação na gestão." },
      { nome: "Ampliação e Fortalecimento das Ações da EMASP", descricao: "Expansão da atuação da Escola Municipal de Administração Pública na formação dos servidores." },
      { nome: "InovaCobes — Inovação em Compras Públicas", descricao: "Programa de modernização das compras municipais, com novas metodologias e capacitação." },
      { nome: "Novo CENTS", descricao: "Reformulação do Cadastro Municipal Único de Entidades Parceiras do Terceiro Setor." },
      { nome: "Escritório de Gerenciamento de Projetos", descricao: "Estruturação do EGP da SEGES para acompanhamento da carteira estratégica." },
      { nome: "Incubadora de Projetos Estratégicos", descricao: "Espaço de estruturação e maturação de novos projetos prioritários da Secretaria." },
      { nome: "Escritório de Processos", descricao: "Mapeamento, redesenho e padronização dos processos de trabalho da PMSP." },
      { nome: "Escritório de Estratégia da SEGES", descricao: "Coordenação do planejamento estratégico e do monitoramento de resultados da pasta." },
      { nome: "Desenvolvimento de Soluções Inovadoras", descricao: "Prototipagem e implantação de soluções para desafios de gestão da Prefeitura." },
      { nome: "ARES — Administração Responsável, Eficiente e Sustentável", descricao: "Programa de racionalização de recursos e sustentabilidade administrativa." },
      { nome: "Escritório de Parcerias e Observatório de Parcerias", descricao: "Qualificação e monitoramento das parcerias com organizações da sociedade civil." },
      { nome: "Observatório de Políticas para Servidores", descricao: "Produção de evidências sobre políticas de pessoal e condições de trabalho no município." },
      { nome: "Reestruturações Organizacionais", descricao: "Apoio técnico às revisões de estrutura dos órgãos da administração municipal." },
      { nome: "FFI Eletrônica e Ingresso Digital", descricao: "Digitalização da ficha funcional individual e do processo de ingresso de novos servidores." },
    ],
    destaques: ["Gestão de pessoas", "Inovação", "Transformação digital", "Parcerias"],
  },
  {
    sigla: "SEPLAN",
    orgao: "Secretaria Municipal de Planejamento e Eficiência",
    descricao:
      "Órgão central de planejamento e orçamento, responsável pelo PPA, Programa de Metas, LDO e LOA. Atua na integração das políticas públicas e na eficiência dos gastos municipais.",
    vigencia: "24 meses",
    appggsNecessarios: 12,
    projetos: [
      { nome: "Estratégia para Eficiência de Gastos", descricao: "Otimização do orçamento público com redução de despesas e aumento do custo-benefício dos programas." },
      { nome: "Monitoramento do Programa de Metas", descricao: "Gestão do SMAE e acompanhamento estratégico das metas do PdM 2025-2028." },
      { nome: "Planejamento Orçamentário Integrado", descricao: "Integração entre PPA, LDO, LOA e Programa de Metas com foco na regionalização." },
      { nome: "Acompanhamento de Fundos e Operações Urbanas", descricao: "Monitoramento de arrecadação, execução orçamentária e impactos de fundos municipais." },
      { nome: "Acompanhamento Estratégico de Projetos", descricao: "Gestão de projetos prioritários com análise preditiva de riscos." },
      { nome: "Tecnologia e Dados (CODATA)", descricao: "Atuação na LGPD, desenvolvimento de sistemas e monitoramento de conformidade." },
      { nome: "Avaliação de Políticas Públicas", descricao: "Realização de estudos avaliativos e divulgação de resultados para subsidiar decisões." },
      { nome: "Bonificação por Resultados", descricao: "Elaboração e operacionalização dos ciclos anuais do programa." },
      { nome: "Observasampa", descricao: "Gestão e aprimoramento da plataforma municipal de indicadores." },
      { nome: "Índice de Distribuição Regional do Gasto Público", descricao: "Construção do IDRGP e territorialização de dados orçamentários." },
      { nome: "Governança do PMRR", descricao: "Articulação intersetorial e indicadores para redução de riscos geológicos e hidrológicos." },
      { nome: "Captação de Recursos Financeiros", descricao: "Prospecção de fontes de financiamento para projetos estratégicos da cidade." },
      { nome: "Monitoramento e Análise de Obras", descricao: "Produção de análises e relatórios sobre a execução das obras municipais." },
      { nome: "Evolução do SMAE", descricao: "Integração de bases e análises preditivas na plataforma de monitoramento das metas." },
      { nome: "Participação Social no Orçamento", descricao: "Aprimoramento das etapas participativas do ciclo orçamentário." },
      { nome: "Gestão da Execução Orçamentária", descricao: "Otimização de processos, alterações orçamentárias e uso gerencial das informações." },
      { nome: "Modelos de Projeção de Despesas", descricao: "Desenvolvimento de modelos analíticos para projeção e regionalização das despesas." },
    ],
    destaques: ["Orçamento", "Metas", "Eficiência", "Dados"],
  },
  {
    sigla: "PGM",
    orgao: "Procuradoria Geral do Município",
    descricao:
      "Órgão jurídico permanente da Prefeitura, responsável pela assessoria jurídica do Executivo, representação judicial, cobrança da dívida ativa e gestão do patrimônio imóvel.",
    vigencia: "24 meses",
    appggsNecessarios: 8,
    projetos: [
      { nome: "Planejamento Estratégico da PGM", descricao: "Formulação de plano estratégico com metas mensuráveis e otimização de recursos." },
      { nome: "Reestruturação da PGM", descricao: "Adequação organizacional às normas técnicas, com piloto na CGGM." },
      { nome: "Mapeamento e Redesenho de Processos", descricao: "Eliminação de gargalos e padronização de fluxos em compras e aquisições." },
      { nome: "Automação e Digitalização", descricao: "Automação de atividades repetitivas, com piloto na Divisão de RH." },
      { nome: "Pesquisa e Difusão do Conhecimento Jurídico", descricao: "Programa de Residência Jurídica e futura Escola de Direito Público." },
      { nome: "Política de Atendimento ao Cidadão", descricao: "Expansão do modelo bem-sucedido da Praça de Dívida Ativa." },
      { nome: "Segurança de Dados e Informações", descricao: "Criação de base unificada para assessorias jurídicas descentralizadas." },
      { nome: "Sistema de Informações Geográficas", descricao: "Implementação de SIG com demandas georreferenciadas." },
    ],
    destaques: ["Jurídico", "Modernização", "Atendimento ao cidadão", "Gestão"],
  },
  {
    sigla: "SECLIMA",
    orgao: "Secretaria Executiva de Mudanças Climáticas",
    descricao:
      "Responsável pela formulação e implementação de políticas climáticas, coordenando o Plano Municipal de Ação Climática (PlanClima SP) com meta de neutralidade de carbono até 2050.",
    vigencia: "24 meses",
    appggsNecessarios: 4,
    projetos: [
      { nome: "Implementação do PlanClima SP", descricao: "Coordenação do Plano Municipal de Ação Climática, com revisão periódica de metas e indicadores." },
      { nome: "Gestão do COMFROTA", descricao: "Transição para frotas mais sustentáveis, incluindo veículos elétricos e combustíveis de baixa emissão." },
      { nome: "Eficiência Energética em Edifícios Públicos", descricao: "Modernização de sistemas HVAC e implementação de gerenciamento de energia no Edifício Matarazzo." },
      { nome: "Captação de Recursos Internacionais", descricao: "Articulação com Banco Mundial, BID e AFD para financiamento de projetos climáticos." },
      { nome: "Mobilidade Sustentável", descricao: "Ações de descarbonização do transporte e incentivo a modos ativos e limpos." },
      { nome: "Refrigeração Sustentável", descricao: "Substituição de sistemas de refrigeração por alternativas de baixa emissão." },
      { nome: "Orçamento Climático", descricao: "Identificação e acompanhamento das despesas municipais com ação climática." },
    ],
    destaques: ["Clima", "Sustentabilidade", "Energia", "Cooperação internacional"],
  },
  {
    sigla: "SEDP",
    orgao: "Secretaria Executiva de Desestatização e Parcerias",
    descricao:
      "Unidade vinculada à SGM, responsável pela implementação do Plano Municipal de Desestatização, gestão de PPPs, concessões e parcerias para potencializar investimentos na cidade.",
    vigencia: "24 meses",
    appggsNecessarios: 3,
    projetos: [
      { nome: "Gestão do Portfólio de Projetos de Desestatização", descricao: "Estruturação de metodologia de gerenciamento e acompanhamento da carteira do PMD." },
      { nome: "Novo Plano Municipal de Desestatização", descricao: "Elaboração de novo PMD adaptado aos desafios atuais da cidade." },
      { nome: "Gestão de Informação e Conhecimento", descricao: "Sistematização do conhecimento técnico e padronização de processos internos." },
      { nome: "Monitoramento e Avaliação de Parcerias", descricao: "Desenvolvimento de metodologia integrada de acompanhamento e avaliação das parcerias." },
      { nome: "Capacitação e Gestão de Recursos", descricao: "Gerenciamento racional de recursos, mapeamento de processos e formação da equipe técnica." },
    ],
    destaques: ["PPPs", "Concessões", "Investimento", "Governança"],
  },
  {
    sigla: "SEHAB",
    orgao: "Secretaria Municipal de Habitação",
    descricao:
      "Responsável pela política habitacional de interesse social, gestão de programas habitacionais e planejamento urbano.",
    vigencia: "24 meses",
    appggsNecessarios: 6,
    projetos: [
      { nome: "Planejamento da Política Habitacional", descricao: "Integração entre peças de planejamento, gestão do patrimônio imobiliário e estruturação de critérios de priorização." },
      { nome: "Gestão Integrada de Programas Habitacionais", descricao: "Mapeamento, redesenho e melhoria de processos de atendimento habitacional provisório e definitivo." },
      { nome: "Gestão de Informações da SEHAB", descricao: "Desenvolvimento do HabitaSampa, aperfeiçoamento de cadastros e sistemas de informação." },
      { nome: "Interlocução entre Planejamento e Áreas Técnicas", descricao: "Articulação entre os diversos setores da Secretaria e instrumentos de planejamento." },
      { nome: "Primeiro Plano de Ação Quadrienal", descricao: "Elaboração do plano quadrienal da política habitacional, com metas e indicadores." },
      { nome: "Criação e Revisão de Programas Habitacionais", descricao: "Instituição formal de programas ainda não plenamente regulamentados." },
      { nome: "Nova Estrutura Organizacional da SEHAB", descricao: "Implementação e operacionalização do novo desenho institucional da Secretaria." },
      { nome: "Fiscalização de Habitação de Interesse Social", descricao: "Estruturação da coordenadoria responsável pela fiscalização de HIS." },
      { nome: "Cooperação Intersecretarial Territorializada", descricao: "Mecanismos de compatibilização de ações habitacionais no território." },
    ],
    destaques: ["Habitação", "Planejamento urbano", "Dados", "Processos"],
  },
  {
    sigla: "SEME",
    orgao: "Secretaria Municipal de Esportes e Lazer",
    descricao:
      "Responsável pelo planejamento e execução das políticas de esportes e lazer, incluindo o programa Rede Olímpica, Bolsa Atleta e gestão de equipamentos esportivos.",
    vigencia: "24 meses",
    appggsNecessarios: 10,
    projetos: [
      { nome: "Planejamento Programático e Orçamentário", descricao: "Elaboração e monitoramento do PdM, PPA e LOA para Esportes e Lazer." },
      { nome: "Sistema de Indicadores e Banco de Dados", descricao: "Monitoramento de programas esportivos com indicadores de desempenho e alcance." },
      { nome: "Banco de Dados de Obras", descricao: "Acompanhamento do andamento das obras de infraestrutura esportiva." },
      { nome: "Chamamentos Públicos", descricao: "Seleção de OSCs para programas esportivos com transparência e eficácia." },
      { nome: "Plano Municipal de Esportes e Lazer", descricao: "Definição de diretrizes e metas para o setor esportivo municipal." },
      { nome: "Gestão do Programa Rede Olímpica", descricao: "Democratização do acesso ao esporte de alto rendimento nos polos existentes." },
      { nome: "Melhoria e Expansão da Rede Olímpica", descricao: "Ampliação do programa para regiões com menor oferta de equipamentos esportivos." },
      { nome: "Expansão do Bolsa Atleta Rei Pelé", descricao: "Melhoria da gestão e ampliação do número de beneficiários do programa." },
      { nome: "Novas Modalidades no COTP", descricao: "Implantação de novas modalidades esportivas no Centro Olímpico de Treinamento e Pesquisa." },
    ],
    destaques: ["Esporte", "Rede Olímpica", "Planejamento", "Inclusão"],
  },
  {
    sigla: "SEPE",
    orgao: "Secretaria Executiva de Projetos Estratégicos",
    descricao:
      "Coordena, integra e articula projetos estratégicos intersetoriais da gestão municipal, priorizando iniciativas que reduzam desigualdades sociais, econômicas e urbanas.",
    vigencia: "24 meses",
    appggsNecessarios: 10,
    projetos: [
      { nome: "Política Municipal Integrada pela Primeira Infância", descricao: "Coordenação do PMPI 2018-2030, fortalecendo a atenção integral a gestantes e crianças de 0 a 6 anos com governança intersetorial." },
      { nome: "Monitoramento e Avaliação do PMPI", descricao: "Estruturação de sistema de monitoramento e avaliação com indicadores e escuta das crianças." },
      { nome: "Sistema de Comunicação Intersetorial", descricao: "Implantação de sistema de TI para comunicação entre secretarias envolvidas na primeira infância." },
      { nome: "Programa Redenção", descricao: "Articulação intersetorial para atenção a pessoas em uso abusivo de álcool e drogas, com integração de bases de dados." },
      { nome: "Monitoramento e Avaliação do Redenção", descricao: "Estruturação de banco de dados e avaliação global das ações como política pública sistêmica." },
      { nome: "Programa Reencontro", descricao: "Promoção da saída qualificada da situação de rua, com integração de serviços e bases de dados municipais." },
      { nome: "NEVICA — Enfrentamento às Violências contra Crianças e Adolescentes", descricao: "Mecanismos intersetoriais, capacitações e fluxos de prevenção e resposta às violências." },
    ],
    destaques: ["Primeira infância", "Intersetorialidade", "Vulnerabilidade social", "Monitoramento"],
  },
  {
    sigla: "SERI",
    orgao: "Secretaria Executiva de Relações Institucionais",
    descricao:
      "Promove a agenda de Governo Aberto e participação social, gerindo a plataforma Participe+ e coordenando o Orçamento Cidadão, Conselhos Participativos e o Programa Diálogo Aberto.",
    vigencia: "24 meses",
    appggsNecessarios: 4,
    projetos: [
      { nome: "Plataforma Participe+", descricao: "Aprimoramento da plataforma digital de participação social, incluindo consultas públicas e georreferenciamento." },
      { nome: "Orçamento Cidadão", descricao: "Implementação e aprimoramento das etapas digitais do orçamento participativo na Plataforma Participe+." },
      { nome: "Ferramenta Conselhos", descricao: "Centralização de informações dos conselhos de políticas públicas com participação social." },
      { nome: "4º Plano de Ação em Governo Aberto", descricao: "Cocriação, implementação e monitoramento do plano 2025-2028 alinhado à OGP." },
      { nome: "Programa Diálogo Aberto", descricao: "Implementação nas 32 subprefeituras para diálogo direto entre gestores e cidadãos." },
      { nome: "Gestão de Emendas Parlamentares", descricao: "Acompanhamento das emendas estaduais e federais destinadas ao município." },
      { nome: "Educação Cidadã em Governo Aberto", descricao: "Formação de um ecossistema municipal de educação cidadã e cultura de transparência." },
      { nome: "Oportunidades de Financiamento e Agenda Legislativa", descricao: "Procedimento padronizado para análise e divulgação centralizada de financiamentos e temas em tramitação." },
    ],
    destaques: ["Governo aberto", "Participação social", "Transparência", "Tecnologia cívica"],
  },
  {
    sigla: "SF",
    orgao: "Secretaria Municipal da Fazenda",
    descricao:
      "Responsável pela gestão fiscal e tributária do município, incluindo previsão de receitas, elaboração de peças orçamentárias e gestão da Planta Genérica de Valores.",
    vigencia: "24 meses",
    appggsNecessarios: 4,
    projetos: [
      { nome: "Projeções de Receitas", descricao: "Aprimoramento dos fluxos de previsão de receitas orçamentárias para PPA, LDO e LOA." },
      { nome: "Projetos Estratégicos e Modelagens Econômicas", descricao: "Apoio a projetos estratégicos com modelagens econômico-financeiras e análises de reequilíbrio contratual." },
      { nome: "Suporte e Estruturação de Atividades", descricao: "Sistematização de informações econômicas e ampliação da interlocução intersecretarial." },
      { nome: "Gestão Tributária com Dados Geoespaciais", descricao: "Escritório de Dados Geoespaciais Estratégicos para análise avançada e maior justiça tributária." },
      { nome: "Fluxos da Administração Indireta", descricao: "Aprimoramento dos fluxos financeiros e de informação com autarquias, fundações e estatais." },
    ],
    destaques: ["Finanças", "Tributação", "Dados geoespaciais", "Orçamento"],
  },
  {
    sigla: "SIURB",
    orgao: "Secretaria Municipal de Infraestrutura Urbana e Obras",
    descricao:
      "Responsável pela execução de projetos de infraestrutura urbana, incluindo pavimentação, pontes, viadutos, sistemas de drenagem e construção de edifícios públicos.",
    vigencia: "12 meses",
    appggsNecessarios: 5,
    projetos: [
      { nome: "SIURBDigital", descricao: "Transformação digital do sistema de planejamento e monitoramento dos projetos de infraestrutura urbana." },
      { nome: "Gerenciamento de Riscos", descricao: "Implementação de plano de gerenciamento de riscos de fluxos e processos internos." },
      { nome: "BIM SIURB", descricao: "Implantação da metodologia BIM (Building Information Modeling) no âmbito da secretaria." },
      { nome: "Programa de Metas 2025-2028", descricao: "Acompanhamento e monitoramento das metas do PdM sob responsabilidade da SIURB." },
      { nome: "Portal Obras Abertas", descricao: "Atualização e sistematização dos dados de obras no portal de transparência." },
    ],
    destaques: ["Infraestrutura", "Transformação digital", "BIM", "Transparência"],
  },
  {
    sigla: "Casa Civil",
    orgao: "Secretaria Municipal da Casa Civil",
    descricao:
      "Articula as relações institucionais do Poder Executivo com o Legislativo e a sociedade civil, coordenando os Conselhos Participativos Municipais e processos de participação social.",
    vigencia: "24 meses",
    appggsNecessarios: 3,
    projetos: [
      { nome: "Padronização de Processos dos CPMs", descricao: "Implementação de modelo estruturado para eficiência e clareza dos fluxos de trabalho dos Conselhos Participativos." },
      { nome: "Capacitação de Conselheiros", descricao: "Desenvolvimento de trilhas de capacitação para conselheiros participativos municipais." },
      { nome: "Engajamento da População", descricao: "Organização de eventos e formações para fortalecer o diálogo entre sociedade civil e poder público." },
      { nome: "Transparência e Controle Social", descricao: "Aprimoramento do acompanhamento de iniciativas intersecretariais com maior transparência." },
      { nome: "Eleição dos CPMs 2027-2028", descricao: "Condução do processo eleitoral para o próximo biênio dos Conselhos Participativos." },
      { nome: "Relatórios Padronizados dos 32 Conselhos", descricao: "Padrão de documentação anual e de transição de biênios, com atividades, desafios e recomendações." },
    ],
    destaques: ["Participação social", "Conselhos", "Transparência", "Governança"],
  },
  {
    sigla: "SMADS",
    orgao: "Secretaria Municipal de Assistência Social",
    descricao:
      "Implementa a política de assistência social do município, gerindo parcerias com organizações da sociedade civil, programas de proteção social e a rede socioassistencial do SUAS.",
    vigencia: "24 meses",
    appggsNecessarios: 14,
    projetos: [
      { nome: "Apoio à atualização dos mecanismos de gestão de parceria na SMADS", descricao: "Elaboração de um Manual de Parcerias e acompanhamento da Portaria Nº 069/SMADS/2024, que institui o Sistema de Gestão do Terceiro Setor (SGTS)." },
      { nome: "Estruturação das atividades do Núcleo de Desenvolvimento Social da SMADS", descricao: "Revisão da metodologia de concessão dos auxílios reencontro, com foco na moradia, e contribuição para a elaboração do PLAMSAN." },
      { nome: "Apoio às ações de enfrentamento a situações de calamidade", descricao: "Melhoria no atendimento socioassistencial em calamidades, garantindo segurança e bem-estar a populações vulneráveis através da oferta de bens e serviços." },
      { nome: "Aperfeiçoamento do Controle Interno", descricao: "Aprimoramento da transparência, tratamento de ações de controle interno e externo, e promoção de uma cultura de integridade na Administração Pública." },
      { nome: "Dimensionamento de equipes nas unidades da SMADS", descricao: "Estudo das necessidades de recursos humanos para gestão de parcerias e adequação à NOB RH SUAS, com elaboração de planilhas de alocação de profissionais." },
      { nome: "Estruturação de gestão estratégica de compras e contratos", descricao: "Apoio ao planejamento de compras e desenvolvimento de fluxos e ferramentas para a execução do Plano de Contratações Anual." },
      { nome: "Modernização e integração de Sistemas Informatizados", descricao: "Apoio à vigilância socioassistencial para qualificação das ofertas e atendimento das demandas." },
      { nome: "Estruturação do Planejamento setorial e orçamentário", descricao: "Criação de um ponto de interlocução na Assessoria Técnica para atender demandas de informação e subsidiar a tomada de decisões." },
      { nome: "Implementação de Plano de Educação Permanente", descricao: "Apoio à implementação do plano de educação para trabalhadores do SUAS e à criação de um Ambiente Virtual de Aprendizagem." },
      { nome: "Estruturação do Planejamento e Execução Orçamentária", descricao: "Integração dos instrumentos de planejamento e orçamento para qualificar a elaboração dos planos da Pasta." },
      { nome: "Desenvolvimento de ações para a melhoria do atendimento ao cidadão", descricao: "Consolidação do Comitê de Atendimento ao Cidadão e melhorias nos serviços, infraestrutura, participação e transparência." },
      { nome: "Rede de Planejamento Sepep", descricao: "Monitoramento e articulação intersecretarial do Programa de Metas e outros instrumentos de planejamento." },
      { nome: "Coordenação do Projeto \"Qualifica SUAS-SP\"", descricao: "Planejamento e detalhamento de ações para aprovação e implementação do projeto, coordenando a Unidade de Gestão de financiamento junto ao Banco Mundial." },
      { nome: "Gestão Documental", descricao: "Diagnóstico da situação documental da SMADS e sugestões para melhoria dos fluxos de gestão documental." },
      { nome: "Desenho de ações de trabalho e renda", descricao: "Articulação com a SMDET para estabelecer fluxos de trabalho e renda no serviço social." },
      { nome: "Redesenho do Programa Renda Mínima", descricao: "Necessidade urgente de reformulação para ampliar a cobertura do programa e alinhar-se à Meta 01 do Programa de Metas, visando atender mais famílias em situação de vulnerabilidade social." },
    ],
    destaques: ["Assistência social", "SUAS", "Parcerias", "Banco Mundial"],
  },
  {
    sigla: "SMC",
    orgao: "Secretaria Municipal de Cultura",
    descricao:
      "Gestão das políticas culturais do município, incluindo museus, programas de formação artística, editais culturais e implementação do Plano Municipal de Cultura.",
    vigencia: "24 meses",
    appggsNecessarios: 4,
    projetos: [
      { nome: "Criação de Novos Memoriais e Museus", descricao: "Memorial Virtual da Migração Nordestina, Memorial dos Aflitos e Museu da História Rural Paulistana." },
      { nome: "Gestão Orçamentária e Financeira", descricao: "Planejamento orçamentário alinhado ao Plano de Metas e Plano de Contratações." },
      { nome: "Editais com Critérios Territoriais e Ações Afirmativas", descricao: "Desenho de editais de formação cultural com critérios de equidade territorial." },
      { nome: "Política Nacional Aldir Blanc", descricao: "Regulamentação e implementação dos recursos do Governo Federal para fomento à cultura." },
      { nome: "Indicadores e Gestão do Conhecimento", descricao: "Sistematização e análise de dados para monitoramento das atividades culturais." },
      { nome: "Governança da Política Cultural", descricao: "Desenvolvimento e implantação de um modelo de governança para a política cultural da Secretaria." },
      { nome: "Modernização da Programação Cultural", descricao: "Revisão e padronização de processos, racionalização de fluxos e instrumentos de monitoramento." },
      { nome: "Modelo de Gestão de Dados", descricao: "Qualificação da produção, integração e análise de informações estratégicas da cultura." },
      { nome: "Governança Intersetorial das Bibliotecas", descricao: "Articulação entre unidades da SMC e demais órgãos para ampliar o impacto social das bibliotecas." },
      { nome: "Planejamento e Gestão de Contratos", descricao: "Padronização de processos, indicadores e mecanismos de controle contratual." },
      { nome: "Governança, Integridade e Controle Institucional", descricao: "Aprimoramento dos mecanismos de integridade e controle interno da Secretaria." },
      { nome: "Plano de Contratações Anual 2027", descricao: "Elaboração e acompanhamento do PCA da pasta." },
      { nome: "Fomentos Federais", descricao: "Fortalecimento da gestão dos recursos federais de cultura no município." },
      { nome: "Formação Cultural e EMIA", descricao: "Mapeamento dos instrumentos de gestão das Escolas de Iniciação Artística e parcerias para formação de artistas educadores." },
    ],
    destaques: ["Cultura", "Museus", "Editais", "Formação artística"],
  },
  {
    sigla: "SMDET",
    orgao: "Secretaria Municipal de Desenvolvimento Econômico e Trabalho",
    descricao:
      "Atua em três frentes — trabalho, empreendedorismo e agricultura urbana — com programas como Operação Trabalho, Bolsa Trabalho, CATE, Ade Sampa e Sampa+Rural.",
    vigencia: "24 meses",
    appggsNecessarios: 20,
    projetos: [
      { nome: "Projetos Estratégicos do Gabinete", descricao: "Atualização do SMAE, articulação intersecretarial e implementação de projetos prioritários." },
      { nome: "Inteligência Analítica", descricao: "Produção de relatórios mensais com dashboards sobre atendimentos, metas e orçamentos." },
      { nome: "Transformação Digital", descricao: "Digitalização das políticas públicas responsáveis por 60% dos orçamentos." },
      { nome: "Controles Internos", descricao: "Implementação de rotinas estruturadas de controle nas políticas com maior orçamento." },
      { nome: "Melhoria de Processos do Operação Trabalho", descricao: "Otimização de fluxos e procedimentos do programa de inclusão produtiva." },
      { nome: "Melhoria de Processos do Bolsa Trabalho", descricao: "Aprimoramento da gestão e alcance do programa de transferência de renda condicionada." },
      { nome: "Melhoria de Processos do CATE", descricao: "Modernização dos Centros de Apoio ao Trabalho e Empreendedorismo." },
      { nome: "Acompanhamento da Ade Sampa", descricao: "Melhoria do monitoramento das ações da agência de desenvolvimento." },
      { nome: "Melhoria do SP Coopera", descricao: "Otimização do programa de apoio ao cooperativismo." },
      { nome: "Melhoria do Sampa+Rural", descricao: "Aprimoramento do programa de agricultura urbana e periurbana." },
    ],
    destaques: ["Trabalho", "Empreendedorismo", "Agricultura urbana", "Transformação digital"],
  },
  {
    sigla: "SMDHC",
    orgao: "Secretaria Municipal de Direitos Humanos e Cidadania",
    descricao:
      "Formula e coordena a política municipal de direitos humanos de forma transversal e interseccional, com 15 coordenações temáticas e 18 colegiados de participação social.",
    vigencia: "24 meses",
    appggsNecessarios: 7,
    projetos: [
      { nome: "Revisão da Estrutura Organizacional", descricao: "Redesenho do organograma, atribuições e gestão da mudança após expansão da secretaria." },
      { nome: "Sistema Integrado de Atendimento (SIAD)", descricao: "Implantação de sistema para centralizar dados de cadastro e atendimento da rede de direitos humanos." },
      { nome: "Capacidades em Tecnologia da Informação", descricao: "Estruturação e qualificação das capacidades de TI para gestão de informação e dados." },
      { nome: "Planejamento Estratégico e Metas", descricao: "Elaboração do Programa de Metas 2025-2028 e monitoramento de planos setoriais." },
      { nome: "Planejamento Orçamentário", descricao: "Melhoria dos processos de planejamento e execução orçamentária, incluindo o Plano de Contratações Anual." },
      { nome: "Estudos Técnicos para Decisão", descricao: "Produção de estudos e evidências para subsidiar a tomada de decisão da Secretaria." },
      { nome: "Segurança Alimentar e Nutricional", descricao: "Monitoramento da política e da rede municipal de segurança alimentar e nutricional." },
      { nome: "Indicadores da SMDHC", descricao: "Qualificação e monitoramento dos indicadores das políticas de direitos humanos." },
      { nome: "Avaliação de Programas e Projetos", descricao: "Estruturação de avaliações dos programas executados pela Secretaria." },
      { nome: "Integridade e Proteção de Dados", descricao: "Implementação do Programa de Integridade e Boas Práticas e do PGPP da Controladoria." },
    ],
    destaques: ["Direitos humanos", "Diversidade", "Gestão da informação", "Participação social"],
  },
  {
    sigla: "SME",
    orgao: "Secretaria Municipal de Educação",
    descricao:
      "A maior secretaria da Prefeitura, com 67% dos servidores ativos, gestão de mais de 4 mil unidades educacionais e orçamento superior a R$ 27 bilhões, atendendo mais de 1 milhão de estudantes.",
    vigencia: "24 meses",
    appggsNecessarios: 15,
    projetos: [
      { nome: "Gestão Estratégica e Governança Institucional", descricao: "Estruturação da governança estratégica, escritório de projetos e coordenação institucional." },
      { nome: "Planejamento Estratégico 2025-2028", descricao: "Diagnóstico de capacidades institucionais e definição de prioridades para o ciclo de gestão." },
      { nome: "Gestão de Processos e Transformação Digital", descricao: "Redesenho de fluxos administrativos, gestão documental e fomento à transformação digital." },
      { nome: "Políticas Educacionais com Foco em Equidade", descricao: "Busca Ativa Escolar, SAEPS, política de proteção de direitos e segurança escolar." },
      { nome: "Programa A Educação Paulistana Pode+ (BID)", descricao: "Implementação do programa em parceria com o Banco Interamericano de Desenvolvimento." },
      { nome: "São Paulo Integral", descricao: "Aprimoramento do programa de educação integral com articulação entre áreas." },
      { nome: "Infraestrutura e Planejamento da Rede Física", descricao: "Planejamento para construção de novas unidades e modelagem de PPPs educacionais." },
      { nome: "Dados, Monitoramento e Avaliação", descricao: "Estratégia de pesquisa, avaliação e painéis de visualização para tomada de decisão." },
      { nome: "Coordenação Institucional no Território", descricao: "Consolidação da atuação da SME junto às Diretorias Regionais de Educação e planos de ação anuais." },
      { nome: "Regionalização do Orçamento", descricao: "Territorialização do orçamento da educação em articulação com COPLAN e DREs." },
      { nome: "Programa de Convivência Escolar", descricao: "Implementação do programa e da política de proteção de direitos em ambientes educacionais." },
      { nome: "Governança de Dados Educacionais", descricao: "Estratégia de governança e análise de dados de aprendizagem, pessoas, orçamento e desigualdades." },
      { nome: "Gestão Documental da Rede", descricao: "Fluxos, normatização, mapeamento de acervos e política de preservação para as unidades escolares." },
      { nome: "Ateliê de Softwares", descricao: "Fomento à transformação digital com desenvolvimento de soluções próprias junto à COTIC." },
      { nome: "Modelagem e Avaliação de Parcerias", descricao: "Modelagem, gestão e avaliação das parcerias da Secretaria." },
      { nome: "Manual de Normas e Procedimentos", descricao: "Ampliação e disseminação do manual junto às DREs e unidades educacionais." },
    ],
    destaques: ["Educação", "Equidade", "BID", "Planejamento"],
  },
  {
    sigla: "SVMA",
    orgao: "Secretaria do Verde e do Meio Ambiente",
    descricao:
      "Responsável pela política ambiental do município, coordenando planos setoriais de áreas verdes, arborização, mata atlântica, educação ambiental, ação climática e gestão de resíduos sólidos, além do licenciamento e fiscalização ambiental.",
    vigencia: "24 meses",
    appggsNecessarios: 0,
    projetos: [
      { nome: "Planejamento Programático e Orçamentário", descricao: "Elaboração e monitoramento do Programa de Metas, PPA, LOA e participação no Orçamento Cidadão, em articulação com a Secretaria da Fazenda." },
      { nome: "Monitoramento dos Planos Setoriais", descricao: "Apoio à execução, monitoramento e revisão dos seis planos coordenados pela SVMA: PLANPAVEL, PMAU, PMMA, PMEA-SP, PlanClima SP e PMSA." },
      { nome: "Gestão de Informações Ambientais", descricao: "Aperfeiçoamento do Relatório de Gestão Ambiental e estruturação do Monitoramento da Vegetação Paulistana (MVP) com sensoriamento remoto e geoprocessamento." },
      { nome: "Modernização de Licenciamento e Fiscalização", descricao: "Revisão e padronização de fluxos de fiscalização ambiental, licenciamento e Termos de Compromisso Ambiental (TCA), com desenvolvimento de sistemas informatizados." },
      { nome: "Gestão de Licitações e Contratos", descricao: "Qualificação dos procedimentos de compras e contratos, incluindo desenvolvimento de sistemas e planejamento das atividades." },
      { nome: "Participação Social", descricao: "Apoio aos conselhos CADES, CONFEMA, CADES Regionais, conselhos de parques e organização da etapa municipal da Conferência do Meio Ambiente." },
      { nome: "Gestão de Resíduos Sólidos", descricao: "Estruturação da atuação da SVMA como coordenadora do Comitê de Gestão de Resíduos Sólidos e atualização do Plano de Gestão Integrada de Resíduos Sólidos." },
      { nome: "Cooperação Internacional", descricao: "Apoio à participação em eventos internacionais e busca por convênios, parcerias e troca de boas práticas em políticas ambientais." },
    ],
    destaques: ["Meio ambiente", "Clima", "Resíduos sólidos", "Licenciamento"],
  },
  {
    sigla: "SMSUB",
    orgao: "Secretaria Municipal das Subprefeituras",
    descricao:
      "Apoia gerencial e administrativamente as decisões do Prefeito sobre as 32 Subprefeituras, acompanhando metas, indicadores, recursos e a execução das diretrizes de zeladoria, fiscalização e planejamento regional.",
    vigencia: "12 meses",
    appggsNecessarios: 7,
    projetos: [
      { nome: "#TodosPeloCentro", descricao: "Atuação no Comitê Intersecretarial de articulação das intervenções urbanas e ações de regulamentação, ativação e eventos para a transformação da Região Central." },
      { nome: "Reestruturação Organizacional", descricao: "Mapeamento das estruturas, competências e atribuições da SMSUB e elaboração de proposta de nova estrutura, superando sobreposições herdadas desde 2003." },
      { nome: "Mapeamento e Redesenho de Fluxos", descricao: "Diagnóstico e redesenho dos processos das áreas da Secretaria, qualificando a interlocução interna e com as 32 subprefeituras." },
      { nome: "Reestruturação da Coordenadoria de Planejamento", descricao: "Apoio à reorganização da COPLAN e aos sistemas SGZ, SGF, Urano e Painel Zeladoria, integrados ao SP156 para monitoramento de zeladoria, chuvas e Ordens de Serviço." },
      { nome: "Projetos das Coordenadorias", descricao: "Diagnóstico, elaboração, implementação e monitoramento de projetos de zeladoria, pavimentação, recapeamento e fiscalização nas coordenadorias e subprefeituras." },
      { nome: "Implementação da LGPD", descricao: "Mapeamento e redesenho de fluxos para adequação à Lei Geral de Proteção de Dados." },
      { nome: "Governança de Políticas Territoriais", descricao: "Integração e governança das políticas executadas pelas 32 subprefeituras." },
      { nome: "Serviços Indivisíveis de Limpeza Urbana", descricao: "Monitoramento e acompanhamento da execução dos serviços de limpeza urbana." },
      { nome: "Governança Tecnológica e Jurídica", descricao: "Aperfeiçoamento da governança de tecnologia e da integração jurídica entre SMSUB e as subprefeituras." },
    ],
    destaques: ["Subprefeituras", "Zeladoria", "Centro", "Processos"],
  },
  {
    sigla: "SMPED",
    orgao: "Secretaria Municipal da Pessoa com Deficiência",
    descricao:
      "Articula a política municipal para pessoas com deficiência e executa serviços finalísticos como Paraoficina Móvel, Central de Intermediação em Libras (CIL), CIPTEA, Observatório Municipal e os Centros TEA e Casa Mãe Paulistana.",
    vigencia: "24 meses",
    appggsNecessarios: 3,
    projetos: [
      { nome: "Programa de Metas, PPA e Inclui Sampa", descricao: "Acompanhamento da execução do PdM 2025-2028, dos PPAs 2022-2025 e 2026-2029 e do Inclui Sampa, garantindo diálogo entre as peças de planejamento." },
      { nome: "Observatório Municipal da Pessoa com Deficiência", descricao: "Apoio ao planejamento e execução das atividades do Observatório, com atualização do portal, sistematização de dados, indicadores e articulações interinstitucionais." },
      { nome: "Chamamentos Públicos e Emendas Parlamentares", descricao: "Apoio aos processos de chamamentos públicos, recebimento de emendas, orientação a entidades executoras e prestação de contas." },
      { nome: "Monitoramento de Parcerias com OSCs", descricao: "Análise, monitoramento e avaliação dos projetos executados via Termos de Fomento, Colaboração e Acordo de Cooperação." },
      { nome: "Centro TEA Zona Norte", descricao: "Monitoramento e avaliação da unidade do Centro Municipal para Pessoas com Transtorno do Espectro do Autismo." },
      { nome: "Casa Mãe Paulistana Zona Leste", descricao: "Acompanhamento e implantação da unidade especializada de atendimento multiprofissional a mães e cuidadoras de pessoas com deficiência." },
      { nome: "Documentos Editalícios do PdM", descricao: "Elaboração de documentos editalícios para os projetos do Programa de Metas sob responsabilidade da SMPED." },
    ],
    destaques: ["Pessoa com deficiência", "TEA", "Observatório", "Parcerias"],
  },
  {
    sigla: "SMS",
    orgao: "Secretaria Municipal da Saúde",
    descricao:
      "Responsável pela gestão municipal do SUS em São Paulo, com orçamento e responsabilidades federativas que demandam qualificação contínua do planejamento, monitoramento, parcerias, compras e políticas de saúde.",
    vigencia: "24 meses",
    appggsNecessarios: 20,
    projetos: [
      { nome: "Planejamento Estratégico", descricao: "Desenvolvimento de processos de planejamento estratégico para a SMS e suas áreas, com metodologia de gestão de programas e projetos." },
      { nome: "Instrumentos de Gestão do SUS", descricao: "Elaboração e monitoramento do Plano Municipal de Saúde, Programação Anual, Relatórios Quadrimestrais e Anuais e planos setoriais e intersecretariais." },
      { nome: "Integração entre Planejamento e Orçamento", descricao: "Monitoramento físico-financeiro do PPA, Programa de Metas, regionalização do Fundo Municipal de Saúde, Agenda 2030 e Orçamento Cidadão." },
      { nome: "Gestão Estratégica de Compras e Logística", descricao: "Aprimoramento dos mecanismos de controle, abastecimento, fluxo de informações e gestão de estoques." },
      { nome: "Contratos, Convênios e Parcerias", descricao: "Aprimoramento de instrumentos contratuais, modelos de avaliação, fluxos de monitoramento e capacitação das unidades descentralizadas para gestão de parcerias." },
      { nome: "Aperfeiçoamento das Políticas de Saúde", descricao: "Suporte técnico ao desenho, monitoramento e avaliação das políticas públicas municipais de saúde, com proposição de indicadores." },
      { nome: "Desenvolvimento Institucional e Organizacional", descricao: "Aprimoramento da estrutura organizacional, gestão documental, gestão do conhecimento e disseminação de metodologias de gestão de projetos." },
      { nome: "Gestão de Pessoas e Formação Continuada", descricao: "Subsídio ao planejamento, monitoramento e desenvolvimento de competências da força de trabalho da Secretaria." },
      { nome: "Governo Digital e Transformação de Processos", descricao: "Coordenação de projetos de tecnologia, digitalização de processos e implantação do processo eletrônico." },
      { nome: "Rede de Planejamento e Programa de Metas", descricao: "Articulação com áreas internas e órgãos externos para construção e monitoramento de indicadores e operação do SMAE." },
    ],
    destaques: ["SUS", "Planejamento", "Parcerias", "Governo digital"],
  },
  {
    sigla: "SMIT",
    orgao: "Secretaria Municipal de Inovação e Tecnologia",
    descricao:
      "Conduz a agenda de inovação, inteligência artificial e transformação digital da Prefeitura, além da governança tecnológica e das certificações de qualidade da gestão municipal.",
    vigencia: "24 meses",
    appggsNecessarios: 4,
    projetos: [
      { nome: "Centro de Inovação e Unidade Avançada de IA", descricao: "Estruturação do centro municipal de inovação e da unidade dedicada a inteligência artificial." },
      { nome: "Plano Municipal de Cidade Inteligente", descricao: "Elaboração do plano de cidade inteligente, resiliente e sustentável." },
      { nome: "Gestão de Projetos Estratégicos", descricao: "Coordenação e monitoramento da carteira de projetos tecnológicos prioritários." },
      { nome: "Certificações Internacionais ISO", descricao: "Renovação anual das certificações de qualidade e segurança da informação." },
    ],
    destaques: ["Inovação", "Inteligência artificial", "Cidade inteligente", "Qualidade"],
  },
  {
    sigla: "SMSU",
    orgao: "Secretaria Municipal de Segurança Urbana",
    descricao:
      "Responsável pela Guarda Civil Metropolitana, pelo atendimento do telefone 153 e pela política municipal de segurança urbana, com foco em prevenção e articulação territorial.",
    vigencia: "24 meses",
    appggsNecessarios: 3,
    projetos: [
      { nome: "Modernização do Rádio da GCM e do 153", descricao: "Modernização do sistema de radiocomunicação da Guarda Civil Metropolitana e migração da central do 153." },
      { nome: "Plano de Segurança Urbana Municipal", descricao: "Gestão dos instrumentos de planejamento da pasta e revisão do plano municipal de segurança." },
      { nome: "Reestruturação Organizacional", descricao: "Revisão da estrutura e das competências da Secretaria." },
    ],
    destaques: ["Segurança urbana", "GCM", "Planejamento", "Tecnologia"],
  },
  {
    sigla: "SMT",
    orgao: "Secretaria Municipal de Mobilidade Urbana e Transporte",
    descricao:
      "Coordena a política de mobilidade da cidade, do PlanMob à eletrificação da frota de ônibus, com forte agenda de dados, contratações e monitoramento de metas.",
    vigencia: "24 meses",
    appggsNecessarios: 12,
    projetos: [
      { nome: "Eletrificação da Frota de Ônibus", descricao: "Participação na Unidade de Gerenciamento do Projeto vinculada ao financiamento de ônibus elétricos." },
      { nome: "Execução do Programa de Metas 2025-2028", descricao: "Atuação sistêmica em ferramentas, articulação institucional, orçamento, licitações e indicadores." },
      { nome: "Revisão do PlanMob", descricao: "Balanço das ações e atualização dos objetivos, diretrizes e planos de mobilidade urbana." },
      { nome: "Regionalização da Execução Orçamentária", descricao: "Territorialização do gasto da Secretaria para maior transparência regional." },
      { nome: "Repositório de Dados de Mobilidade", descricao: "Banco de projetos com potencial de implementação, ampliando transparência e participação social." },
      { nome: "Integridade e Proteção de Dados", descricao: "Fortalecimento do Programa de Integridade e Boas Práticas e da adequação à LGPD." },
      { nome: "Monitoramento do PlanClima na Mobilidade", descricao: "Mecanismos de acompanhamento das ações climáticas e de planos transversais na pasta." },
      { nome: "Governança e Inteligência para Decisão", descricao: "Revisão da estrutura organizacional e uso de dados no suporte às decisões." },
      { nome: "Plano Anual de Contratações", descricao: "Estruturação do PCA e aprimoramento dos processos de contratação." },
      { nome: "Centro de Operações do BRT Aricanduva", descricao: "Monitoramento e condução do processo de implantação do centro de operações." },
      { nome: "Cultura Cicloviária", descricao: "Consolidação e qualificação dos dados de mobilidade por bicicleta e busca por certificações." },
      { nome: "Participação Social", descricao: "Processos de recepção e sistematização das contribuições dos espaços participativos." },
    ],
    destaques: ["Mobilidade", "Eletrificação", "Dados", "Participação social"],
  },
  {
    sigla: "SMUL",
    orgao: "Secretaria Municipal de Urbanismo e Licenciamento",
    descricao:
      "Responsável pelo planejamento urbano, licenciamento edilício e pelos instrumentos de desenvolvimento urbano da cidade, incluindo a agenda do Centro e o saneamento ambiental.",
    vigencia: "24 meses",
    appggsNecessarios: 6,
    projetos: [
      { nome: "Modernização do Licenciamento", descricao: "Revisão e digitalização dos processos de licenciamento edilício e urbanístico." },
      { nome: "Desenvolvimento Urbano do Centro", descricao: "Gestão dos instrumentos e projetos de requalificação da região central." },
      { nome: "Política Municipal de Saneamento Ambiental", descricao: "Gestão de políticas, planos e projetos de saneamento ambiental." },
      { nome: "Política Municipal de Desenvolvimento Urbano", descricao: "Gestão dos planos e projetos ligados ao Plano Diretor e à legislação urbanística." },
      { nome: "Desenvolvimento Organizacional", descricao: "Fortalecimento institucional e organizacional da Secretaria." },
      { nome: "Atendimento ao Cidadão", descricao: "Desenvolvimento da política de atendimento ao cidadão em SMUL." },
    ],
    destaques: ["Urbanismo", "Licenciamento", "Centro", "Saneamento"],
  },
];

// Órgãos sem Plano de Atuação Institucional vigente (sumário de agosto/2026)
const semPai = [
  { sigla: "SECOM", orgao: "Secretaria Especial de Comunicação" },
  { sigla: "SMJ", orgao: "Secretaria Municipal de Justiça" },
  { sigla: "SMRI", orgao: "Secretaria Municipal de Relações Internacionais" },
  { sigla: "SMTUR", orgao: "Secretaria Municipal de Turismo" },
];

const planosFallback = planos;

const PlanosAtuacaoPage = () => {
  const [expandido, setExpandido] = useState<string | null>(null);
  const f = usePageFields("planos-atuacao");
  const planosLista = useCMSList<PlanoAtuacao>(getPlanos as any, planosFallback);
  const totalAppggs = planosLista.reduce((s, p) => s + (p.appggsNecessarios || 0), 0);
  const totalProjetos = planosLista.reduce((s, p) => s + (p.projetos?.length || 0), 0);

  const toggle = (sigla: string) => {
    setExpandido(expandido === sigla ? null : sigla);
  };

  return (
    <PageLayout>
      <SEO title="PAI \u2014 Planos de Atua\u00e7\u00e3o Institucional | APOGESP" description="Planos de atua\u00e7\u00e3o institucional e cases de impacto da carreira APPGG na administra\u00e7\u00e3o municipal de S\u00e3o Paulo." path="/planos-atuacao" />
      <PageHero
        title={field(f, "planos-atuacao.hero.titulo", "Planos de Atuação Institucional")}
        subtitle={field(f, "planos-atuacao.hero.subtitulo", "Os PAIs formalizam a demanda de cada órgão por APPGGs, detalhando projetos estratégicos, resultados esperados e competências necessárias. Conheça onde e como os analistas contribuem para a modernização da gestão pública em São Paulo.")}
      />

      {/* Números */}
      <section className="py-16 md:py-20 border-b border-luxury-border">
        <div className="container max-w-4xl">
          <div className="grid grid-cols-3 gap-8 text-center">
            <FadeIn>
              <div>
                <span className="text-3xl md:text-4xl font-display text-foreground">{planosLista.length}</span>
                <p className="text-xs font-light text-text-caption mt-1 tracking-wide uppercase">{field(f, "planos-atuacao.stats.orgaos", "Órgãos com PAI")}</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div>
                <span className="text-3xl md:text-4xl font-display text-foreground">{totalProjetos}</span>
                <p className="text-xs font-light text-text-caption mt-1 tracking-wide uppercase">{field(f, "planos-atuacao.stats.projetos", "Projetos Estratégicos")}</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div>
                <span className="text-3xl md:text-4xl font-display text-foreground">{totalAppggs}</span>
                <p className="text-xs font-light text-text-caption mt-1 tracking-wide uppercase">{field(f, "planos-atuacao.stats.appggs", "APPGGs Demandados")}</p>
              </div>
            </FadeIn>
          </div>
          <p className="text-[10px] font-light tracking-luxury uppercase text-text-caption/70 text-center mt-8">
            APPGGs em exercício por órgão · snapshot de {snapshot.mesReferencia}
          </p>
        </div>
      </section>

      {/* Planos */}
      <section className="py-20 md:py-28">
        <div className="container max-w-4xl">
          <SectionTitle label={field(f, "planos-atuacao.detalhamento.label", "Detalhamento")} title={field(f, "planos-atuacao.detalhamento.titulo", "Planos por Órgão")} />

          <div className="space-y-4">
            {planosLista.map((plano, i) => (
              <FadeIn key={plano.sigla} delay={i * 0.03}>
                <div className="border border-luxury-border rounded-sm overflow-hidden">
                  {/* Header */}
                  <button
                    onClick={() => toggle(plano.sigla)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-section-alt/50 transition-colors duration-300"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="flex-shrink-0 w-10 h-10 rounded-sm bg-gold/10 flex items-center justify-center">
                        <Building2 size={16} className="text-gold" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs font-medium tracking-wider uppercase text-gold">{plano.sigla}</span>
                          <span className="text-[11px] text-text-caption">·</span>
                          <span className="text-[11px] text-text-caption">
                            {(() => {
                              const atuais = appggsAtuaisPorSigla(plano.sigla);
                              const n = atuais ?? plano.appggsNecessarios;
                              return `${n} APPGG${n === 1 ? "" : "s"}`;
                            })()}
                          </span>
                          <span className="text-[11px] text-text-caption">·</span>
                          <span className="text-[11px] text-text-caption">{plano.projetos.length} projeto{plano.projetos.length > 1 ? "s" : ""}</span>
                        </div>
                        <h3 className="text-sm font-display font-normal text-foreground mt-0.5 truncate">{plano.orgao}</h3>
                      </div>
                    </div>
                    {expandido === plano.sigla ? (
                      <ChevronUp size={16} className="text-text-caption flex-shrink-0" />
                    ) : (
                      <ChevronDown size={16} className="text-text-caption flex-shrink-0" />
                    )}
                  </button>

                  {/* Conteúdo expandido */}
                  {expandido === plano.sigla && (
                    <div className="px-6 pb-6 border-t border-luxury-border/50">
                      <p className="text-sm font-light text-text-body leading-relaxed mt-5 mb-6">{plano.descricao}</p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {plano.destaques.map((d) => (
                          <span key={d} className="text-[11px] px-2.5 py-1 rounded-sm bg-gold/8 text-gold tracking-wide">
                            {d}
                          </span>
                        ))}
                      </div>

                      {/* Projetos */}
                      <div className="space-y-0 border-t border-luxury-border/50">
                        {plano.projetos.map((projeto, j) => (
                          <div key={j} className="py-4 border-b border-luxury-border/30 last:border-b-0">
                            <div className="flex items-start gap-3">
                              <Target size={12} className="text-gold mt-1 flex-shrink-0" />
                              <div>
                                <h4 className="text-sm font-medium text-foreground">{projeto.nome}</h4>
                                <p className="text-xs font-light text-text-caption mt-1 leading-relaxed">{projeto.descricao}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn>
            <div className="mt-12 border-t border-luxury-border pt-8">
              <p className="text-[10px] font-medium tracking-luxury uppercase text-text-caption mb-4">
                Órgãos sem PAI vigente
              </p>
              <div className="flex flex-wrap gap-2">
                {semPai.map((o) => (
                  <span
                    key={o.sigla}
                    title={o.orgao}
                    className="text-[11px] px-2.5 py-1 rounded-sm border border-luxury-border text-text-caption tracking-wide"
                  >
                    {o.sigla} · {o.orgao}
                  </span>
                ))}
              </div>
              <p className="text-xs font-light text-text-caption mt-4 leading-relaxed">
                Fonte: Sumário dos Projetos dos Planos de Atuação Institucional — Assessoria de Carreiras Transversais (ACT/SEGES), agosto de 2026.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-section-alt">
        <div className="container max-w-3xl text-center">
          <FadeIn>
            <p className="text-xs font-medium tracking-luxury uppercase text-gold mb-4">
              {field(f, "planos-atuacao.cta.label", "Presença institucional")}
            </p>
            <h2 className="text-2xl md:text-3xl font-display font-normal text-foreground mb-4">
              {field(f, "planos-atuacao.cta.titulo", "{n} órgãos com planos formalizados").replace("{n}", String(planosLista.length))}
            </h2>
            <p className="text-sm font-light text-text-body leading-relaxed max-w-xl mx-auto">
              {field(f, "planos-atuacao.cta.texto", "Os Planos de Atuação Institucional são instrumentos vivos. Cada PAI formaliza a demanda estratégica de um órgão por APPGGs, demonstrando o alcance da carreira na modernização da gestão pública de São Paulo.")}
            </p>
          </FadeIn>
        </div>
      </section>
    </PageLayout>
  );
};

export default PlanosAtuacaoPage;

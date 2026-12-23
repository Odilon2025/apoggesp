import diretoraMariaCamila from "@/assets/diretora-maria-camila.jpg";
import diretorOdilon from "@/assets/diretor-odilon.jpg";
import diretorCaio from "@/assets/diretor-caio.jpg";
import diretorHenrique from "@/assets/diretor-henrique.jpg";
import diretorJoao from "@/assets/diretor-joao.jpg";
import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import FadeIn from "@/components/FadeIn";
import SEO from "@/components/SEO";
import { snapshot as snapshotFallback } from "@/data/snapshot";
import { getSnapshot } from "@/lib/cms";

type Card = { title: string; text: string; to?: string };
type Section = {
  seo: string;
  description: string;
  label: string;
  title: string;
  subtitle: string;
  intro: string;
  paragraphs: string[];
  cardsTitle?: string;
  cards?: Card[];
  note?: string;
};

const sections: Record<string, Section> = {
  career: {
    seo: "The APPGG career",
    description: "History, responsibilities and legal framework of São Paulo's Public Policy and Government Management Analysts.",
    label: "The career",
    title: "Public Policy and Government Management Analysts",
    subtitle: "A cross-cutting municipal career created to strengthen the planning, implementation, coordination, monitoring and evaluation of public policies.",
    intro: "A permanent capacity for government",
    paragraphs: [
      "In 2015, the Municipality of São Paulo created a graduate-level career dedicated to planning, implementing and evaluating public policies. Municipal Law No. 16,193 established responsibilities including the implementation, supervision, coordination, execution, monitoring and evaluation of projects, activities and public policies in support of government priorities.",
      "APPGGs work alongside other municipal careers and agency leadership, connecting technical design to implementation across different policy areas and government cycles. They translate priorities into projects, indicators, processes and deliverables in dialogue with technical teams and institutional partners.",
      "Public managers, economists, social scientists, engineers and lawyers bring different perspectives to a shared task: turning complex public problems into feasible decisions. Admission is through a competitive public selection process requiring a university degree.",
    ],
    cardsTitle: "Areas of responsibility",
    cards: [
      { title: "Public policy", text: "Design, implementation and evaluation across all areas of municipal government." },
      { title: "Strategic planning", text: "Strategic planning and monitoring of São Paulo's Goals Program." },
      { title: "Priority projects", text: "Project management and coordination of cross-agency deliverables." },
      { title: "Public service innovation", text: "Behavioral science and citizen-centered design with technical teams." },
      { title: "Cross-sector coordination", text: "Collaboration among agencies on integrated public policies." },
      { title: "Budget and fiscal governance", text: "Support for budget governance, fiscal management and intergovernmental transfers." },
      { title: "Digital transformation", text: "Information management, monitoring systems and digital government." },
      { title: "State capacity", text: "Leadership development, team capability and institutional learning." },
    ],
    note: "Official legislation remains in Portuguese. Explore the English legal framework, career atlas and assignment dashboard below.",
  },
  work: {
    seo: "Our work",
    description: "APPGG work plans and priority themes across São Paulo's municipal government.",
    label: "Our work",
    title: "Management capacity across municipal government",
    subtitle: "APPGGs contribute to projects that connect strategy, technical coordination and implementation in municipal agencies.",
    intro: "Institutional Action Plans",
    paragraphs: [
      "Institutional Action Plans organize priority projects by municipal agency. They document the initiatives in which APPGGs participate and the management capabilities required to carry them out.",
      "The plans bring together cross-cutting themes while preserving each agency's institutional responsibilities. Project titles, descriptions and current details remain available in the Portuguese work-plan section.",
    ],
    cardsTitle: "Priority themes",
    cards: [
      { title: "Integrity and anti-corruption", text: "Prevention, transparency, internal control, auditing and accountability.", to: "/en/themes/integrity" },
      { title: "Sustainability", text: "Environmental commitments, climate policy and public ESG.", to: "/en/themes/sustainability" },
      { title: "Technological innovation", text: "Digital transformation, data, information systems and public platforms.", to: "/en/themes/innovation" },
      { title: "Planning and fiscal efficiency", text: "Government targets, efficient spending, revenue and results-based management.", to: "/en/themes/fiscal" },
      { title: "Social policy and human rights", text: "Social assistance, early childhood, inclusion and human rights.", to: "/en/themes/social" },
      { title: "Housing and urban development", text: "Housing, planning, public works, licensing and city services.", to: "/en/themes/urban" },
      { title: "Concessions and partnerships", text: "Concessions, public-private partnerships and civil society partnerships.", to: "/en/themes/partnerships" },
      { title: "Work plans by agency", text: "The complete portfolio of projects and priorities by municipal agency.", to: "/en/work" },
    ],
    note: "Theme pages include links to the underlying institutional work plans.",
  },
  results: {
    seo: "Results and case studies",
    description: "Examples of APPGG collaboration in municipal public policies, management and innovation.",
    label: "Results",
    title: "Technical work applied to public challenges",
    subtitle: "Case studies document collective work with municipal teams and institutional partners, without attributing public outcomes to a single career.",
    intro: "Three forms of collaboration",
    paragraphs: [
      "APPGGs support public policy design, strategic management and governance, and cross-sector coordination and innovation. Their contribution is to connect evidence, institutions and implementation.",
      "The examples below summarize documented cases. Complete accounts, context and institutional credits are available in Portuguese.",
    ],
    cardsTitle: "Selected case studies",
    cards: [
      { title: "SMAE — Strategic Monitoring System", text: "A public platform developed with FGV to monitor goals, sectoral plans, projects, works and transfers. It has five operational modules and more than 500 active users." },
      { title: "SP156 — Municipal Service Portal", text: "Usability research and iterative prototyping with the responsible teams raised the resolution rate to 84% and reduced abandonment by 30%." },
      { title: "Behavioral science for school meals", text: "Work with Lab11 and CODAE/SME produced an average 13.8% increase in meal participation and a reduction of 3 kg of wasted food per participating school." },
      { title: "MEI Nota Fácil", text: "Digital service redesign involved 2,044 microentrepreneurs, identified 39 journey pain points and tested 13 prototypes. The app received a 4.8 Play Store rating in the documented period." },
    ],
    note: "Figures reproduce the documented case studies and refer to their original periods and scopes.",
  },
  knowledge: {
    seo: "Knowledge and publications",
    description: "Research, publications, observatories, interviews and reference resources from APOGESP.",
    label: "Knowledge",
    title: "Evidence and institutional knowledge",
    subtitle: "Technical resources about the APPGG career, public management and São Paulo's municipal workforce.",
    intro: "A public knowledge base",
    paragraphs: [
      "APOGESP produces and organizes knowledge to support professional development, institutional memory and informed public debate.",
      "Explore English versions of the publications index, wiki, useful links and news. Original documents and references are preserved in their source format.",
    ],
    cardsTitle: "Explore the resources",
    cards: [
      { title: "Publications", text: "Technical notes, studies and documents.", to: "/en/publications" },
      { title: "Career Wiki", text: "Collaborative articles and references about the APPGG career.", to: "/en/wiki" },
      { title: "Attrition Observatory", text: "Indicators on departures, unpaid leave and other absences.", to: "/en/attrition" },
      { title: "Probationary Period Observatory", text: "Competency assessment, psychosocial risks, legal safeguards and case law.", to: "/en/probation" },
      { title: "Press coverage", text: "Media coverage of APPGGs.", to: "/en/clipping" },
      { title: "Interviews", text: "Conversations with APPGGs.", to: "/en/interviews" },
      { title: "News", text: "Institutional announcements and analysis.", to: "/en/news" },
      { title: "Agencies and assignments", text: "A dashboard of APPGG distribution across municipal agencies.", to: "/en/assignments" },
      { title: "Useful links", text: "Municipal systems, open data and legislation.", to: "/en/useful-links" },
    ],
    note: "Original source documents and detailed institutional research remain available in Portuguese.",
  },
  priorities: {
    seo: "Career priorities",
    description: "APOGESP's institutional priorities for professional recognition and municipal state capacity.",
    label: "Priorities",
    title: "Professional recognition and state capacity",
    subtitle: "APOGESP presents evidence and institutional arguments for a competitive, sustainable and valued municipal career.",
    intro: "A technical case for valorization",
    paragraphs: [
      "The salary campaign compares career structures and presents documented examples of APPGG collaboration in fiscal efficiency, public safety, procurement, digital services and strategic monitoring.",
      "The institutional comparison with São Paulo's Environmental Management Analyst career provides a precedent for reviewing career design and recognition within the municipal administration.",
      "The appointments page recognizes the public authorities involved in the appointment of successful candidates and reaffirms the career's commitment to public service.",
    ],
    cardsTitle: "Current institutional agendas",
    cards: [
      { title: "Professional recognition and compensation", text: "Comparative references, retention risks and evidence on the value of technical management capacity.", to: "/en/priorities" },
      { title: "Appointments", text: "Institutional appreciation for the appointment of successful APPGG candidates.", to: "/en/appointments" },
    ],
    note: "Detailed figures, comparative tables and legal references are available in Portuguese.",
  },
  about: {
    seo: "About APOGESP",
    description: "Mission, objectives, governance and independence of APOGESP.",
    label: "The association",
    title: "The institutional representation of São Paulo's APPGGs",
    subtitle: "APOGESP promotes professional recognition and produces knowledge to strengthen municipal public management.",
    intro: "Who we are",
    paragraphs: [
      "APOGESP is the representative association of Public Policy and Government Management Analysts of the Municipality of São Paulo. It brings together members of the career to promote professional recognition, produce knowledge and support informed dialogue about municipal management capacity.",
      "As an independent, non-profit civil association, APOGESP works in three areas: institutional representation, knowledge production and dialogue with public agencies, partner organizations and civil society.",
      "Its mission is to strengthen the APPGG career and contribute to better public management through technical work, qualified representation, cross-sector coordination and lasting state capacity.",
    ],
    cardsTitle: "Objectives",
    cards: [
      { title: "Recognition", text: "Promote recognition of the career as a strategic component of municipal management." },
      { title: "Effective public policy", text: "Support technically rigorous design and effective implementation." },
      { title: "Knowledge", text: "Produce and share original knowledge about municipal government management." },
      { title: "Representation", text: "Represent members' interests independently and transparently." },
      { title: "Professional development", text: "Invest in continuing development and durable state capacity." },
      { title: "Public debate", text: "Encourage qualified debate about public administration and municipal policies." },
    ],
    note: "APOGESP is independent from São Paulo City Hall. It is not part of the municipal administration and does not speak on its behalf.",
  },
  contact: {
    seo: "Contact",
    description: "Official APOGESP institutional contact channels.",
    label: "Contact",
    title: "Talk to APOGESP",
    subtitle: "For public managers, researchers, journalists, members and anyone interested in municipal public management and the APPGG career.",
    intro: "Institutional contact",
    paragraphs: [
      "APOGESP receives messages from members, public managers, researchers, journalists and citizens interested in the APPGG career and municipal public management in São Paulo.",
      "Messages are reviewed by the association. For official municipal services, use São Paulo City Hall's own service channels.",
    ],
    note: "São Paulo — SP, Brazil",
  },
};

const EnglishSectionPage = () => {
  const { section = "" } = useParams();
  const content = sections[section];
  const [snap, setSnap] = useState(snapshotFallback);

  useEffect(() => {
    document.documentElement.lang = "en";
    getSnapshot<typeof snapshotFallback>().then((value) => value && setSnap(value));
    return () => { document.documentElement.lang = "pt-BR"; };
  }, []);

  if (!content) return <Navigate to="/en" replace />;

  return (
    <PageLayout>
      <SEO title={`${content.seo} | APOGESP`} description={content.description} path={`/en/${section}`} />
      <PageHero label={content.label} title={content.title} subtitle={content.subtitle} />

      <section className="py-20 md:py-28 bg-card">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4"><SectionTitle label={content.label} title={content.intro} /></div>
          <div className="lg:col-span-8">
            <FadeIn>
              <div className="space-y-5 text-sm md:text-base font-light text-text-body leading-[1.8]">
                {content.paragraphs.map((p) => <p key={p}>{p}</p>)}
              </div>
              {section === "contact" && (
                <a href="mailto:apogesp@gmail.com" className="mt-8 inline-flex items-center gap-2 text-sm text-accent hover:text-foreground transition-colors">
                  <Mail size={15} strokeWidth={1.5} className="text-gold" /> apogesp@gmail.com
                </a>
              )}
            </FadeIn>
          </div>
        </div>
      </section>

      {section === "career" && <div className="container py-6 flex flex-wrap gap-6"><Link to="/en/career-atlas" className="text-accent underline">Career atlas</Link><Link to="/en/legal-framework" className="text-accent underline">Legal framework</Link><Link to="/en/diversity" className="text-accent underline">Diversity</Link><Link to="/en/assignments" className="text-accent underline">Agency assignments</Link></div>}
      {section === "career" && (
        <section className="py-16 bg-section-alt border-y border-luxury-border">
          <div className="container grid grid-cols-1 sm:grid-cols-3 gap-10">
            {[
              [snap.total, "active analysts"],
              [snap.totalOrgaos, "municipal agencies"],
              [snap.indicadores.lideranca, "in leadership positions"],
            ].map(([value, label]) => (
              <div key={label}><span className="block font-display text-4xl text-gold">{value}</span><span className="mt-2 block text-xs font-light text-text-caption">{label}</span></div>
            ))}
          </div>
        </section>
      )}

      {content.cards && (
        <section className="py-20 md:py-24 bg-section-alt">
          <div className="container">
            <SectionTitle label="Explore" title={content.cardsTitle ?? ""} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-luxury-border mt-8">
              {content.cards.map((card, index) => {
                const inner = <><span className="text-[10px] text-gold">{String(index + 1).padStart(2, "0")}</span><h3 className="mt-4 font-display text-xl text-foreground">{card.title}</h3><p className="mt-3 text-sm font-light text-text-body leading-relaxed">{card.text}</p>{card.to && <ArrowUpRight size={16} className="mt-5 text-gold" />}</>;
                return <FadeIn key={card.title} delay={index * 0.04} className="h-full">{card.to ? <Link to={card.to} className="block h-full bg-card p-7 hover:bg-card-hover transition-colors">{inner}</Link> : <div className="h-full bg-card p-7">{inner}</div>}</FadeIn>;
              })}
            </div>
          </div>
        </section>
      )}

      {section === "about" && (
        <section className="py-20 bg-card">
          <div className="container"><SectionTitle label="Governance" title="Board and councils" /><div className="mt-8 grid md:grid-cols-2 gap-6">{[{name:"Maria Camila Florêncio Dotto",role:"General Director",img:diretoraMariaCamila,bio:"APPGG since 2017, assigned to PGM. Has 18 years of experience in social projects, public policy, health, education, innovation, technology, transparency, oversight and public participation. Holds a law degree, a master's in law and a doctorate in Public Administration and Government."},
{name:"Odilon Alves Cândido",role:"Legal Affairs",img:diretorOdilon,bio:"APPGG since 2024, assigned to PGM. A law graduate, lawyer and master's student in Public Management and Policy at FGV, with ten years of public sector experience. Advocates career recognition as a means of strengthening municipal public management."},
{name:"Caio Rocha",role:"Administrative and Financial Affairs",img:diretorCaio,bio:"APPGG since 2024, assigned to PGM. Chemical engineer and master's graduate in economics with private-sector experience, particularly management consulting. Entered public service to contribute to policies with greater social impact."},
{name:"Henrique Pougy",role:"Professional Affairs and Continuing Education",img:diretorHenrique,bio:"APPGG since 2016, working with data and analytics at São Paulo City Hall. A social sciences graduate, specialist in Data Science and Big Data, and master's graduate in Intelligent Systems with a focus on Bayesian statistics. Advocates recognition and better working conditions."},
{name:"João Resende",role:"Institutional Affairs and Communication",img:diretorJoao,bio:"APPGG since 2022, assigned to the Municipal Comptroller General's Office. Sociologist and master's graduate in Public Policy Management, with experience at CGM, Osasco City Hall and the São Paulo State Social Development Department in public transparency, planning and social indicators. Participated in mobilization for appointments from the career's first recruitment competition."}].map(b=><article className="border border-luxury-border p-5 flex gap-4" key={b.name}><img src={b.img} alt={b.name} className="w-24 h-28 object-cover"/><div><h3 className="font-display text-lg">{b.name}</h3><p className="text-xs text-gold mb-2">{b.role}</p><p className="text-sm">{b.bio}</p></div></article>)}</div><p className="text-xs text-text-caption mt-4">Biographies translated from the association’s published Portuguese profiles.</p><div className="mt-8 grid md:grid-cols-2 gap-x-12 gap-y-4 text-sm font-light text-text-body">
            {[
              ["Ethics Council", "José Carlos Callegari · Mônica de Azevedo Costa Nogara · Nathalia Leone Marco"], ["Audit Council", "Cassiana Montesião de Sousa · Larissa Diana Michelam · Og Oliveira Pinto"],
            ].map(([name, role]) => <div key={name} className="border-t border-luxury-border pt-4"><span className="block text-foreground">{name}</span><span className="mt-1 block text-xs text-text-caption">{role}</span></div>)}
          </div></div>
        </section>
      )}

      {content.note && <section className="py-10 bg-card border-t border-luxury-border"><div className="container flex flex-col md:flex-row md:items-center justify-between gap-5"><p className="max-w-3xl text-xs font-light text-text-caption leading-relaxed">{content.note}</p><Link to="/en" className="inline-flex items-center gap-2 text-xs text-accent hover:text-foreground">English overview <ArrowRight size={13} /></Link></div></section>}
    </PageLayout>
  );
};

export default EnglishSectionPage;

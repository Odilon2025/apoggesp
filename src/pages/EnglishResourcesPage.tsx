import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";
import SEO from "@/components/SEO";
import { getAPPGGsMundo, getClipping, getEntrevistas, getLinksUteis, getPublicacoes } from "@/lib/cms";
import { getWikiVerbetes } from "@/lib/wiki";
import { listPublicadas } from "@/lib/noticias";
import translations from "@/data/enTranslations.json";

const dictionary = translations as Record<string, string>;
export const translatePublished = (value: string | undefined | null) => value ? (Object.prototype.hasOwnProperty.call(dictionary, value.trim()) ? dictionary[value.trim()] : value) : "";
const isTranslated = (value?: string | null) => !value || Object.prototype.hasOwnProperty.call(dictionary, value.trim());
const date = (value?: string) => { if (!value) return ""; const parsed = new Date(value); return Number.isNaN(parsed.getTime()) ? value : parsed.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }); };

type Resource = { title: string; description: string; original: string };
const resources: Record<string, Resource> = {
  news: { title: "News", description: "Institutional announcements and analysis from APOGESP.", original: "/noticias" },
  publications: { title: "Publications", description: "Reports, studies and documents from the APPGG career.", original: "/publicacoes" },
  wiki: { title: "Career Wiki", description: "Collaborative knowledge and references about the APPGG career.", original: "/wiki" },
  "useful-links": { title: "Useful links", description: "Public systems, open data and Brazilian legislation.", original: "/links-uteis" },
  "around-the-world": { title: "Public management careers around the world", description: "Public policy and government management professionals in different countries.", original: "/appggs-pelo-mundo" },
  clipping: { title: "Press coverage", description: "Media coverage of the APPGG career and APOGESP.", original: "/clipping" },
  interviews: { title: "Interviews", description: "Conversations with APPGGs about public management and state capacity.", original: "/entrevistas" },
};

const Shell = ({ section, children, title }: {section:string; children:React.ReactNode; title?:string}) => {
  const { slug } = useParams();
  const r = resources[section];
  return <PageLayout><SEO title={`${title ?? r.title} | APOGESP`} description={r.description} path={`/en/${section}${slug ? `/${slug}` : ""}`} />
    <PageHero label="APOGESP" title={title ?? r.title} subtitle={r.description} />
    <section className="py-16 md:py-24 bg-card"><div className="container max-w-5xl space-y-8">{children}
      <Link to={r.original} className="inline-flex text-sm text-accent underline">Portuguese version</Link>
    </div></section></PageLayout>;
};

const Status = ({ loading, error, empty }: {loading:boolean;error:boolean;empty:boolean}) => loading ? <p role="status">Loading…</p> : error ? <p role="alert">Unable to load this content. Please try again later.</p> : empty ? <p>No published items yet.</p> : null;
const Original = ({ value }: {value?:string|null}) => value ? <div className="text-sm leading-relaxed whitespace-pre-line" lang={isTranslated(value) ? "en" : "pt-BR"}>{translatePublished(value)}{!isTranslated(value) && <span className="block text-xs text-text-caption mt-2" lang="en">Original Portuguese text — English translation pending.</span>}</div> : null;
const External = ({url, children}:{url:string;children:React.ReactNode}) => <a className="text-sm text-accent underline" href={url} target="_blank" rel="noopener noreferrer">{children}</a>;
const Card = ({children}:{children:React.ReactNode}) => <article className="border border-luxury-border p-6 space-y-3 min-w-0 break-words">{children}</article>;

export const EnglishNews = () => {
 const {slug} = useParams();
 const q = useQuery({queryKey:["en","news"],queryFn:()=>listPublicadas(100)});
 const items = slug ? (q.data ?? []).filter(n=>n.slug===slug) : (q.data ?? []);
 return <Shell section="news"><Status loading={q.isLoading} error={q.isError} empty={!items.length}/>
 <div className={slug ? "space-y-6" : "grid md:grid-cols-2 gap-5"}>{items.map(n=><Card key={n.id}>
 {n.capa_url && <img src={n.capa_url} alt="" loading="lazy" className="w-full aspect-video object-cover"/>}
 <p className="text-xs text-gold">{date(n.publicado_em)} · {n.autor}</p>
 <h2 className="font-display text-xl"><Link to={`/en/news/${n.slug}`}>{translatePublished(n.titulo)}</Link></h2>
 <Original value={n.resumo}/>
 {slug ? <><p className="text-xs text-text-caption">{isTranslated(n.conteudo) ? "English translation" : "Full article is currently available in Portuguese."}</p>{isTranslated(n.conteudo) && <div className="prose max-w-none"><ReactMarkdown>{translatePublished(n.conteudo)}</ReactMarkdown></div>}<Link className="text-accent underline text-sm" to={`/noticias/${n.slug}`}>Read original article</Link></> : <Link className="text-accent underline text-sm" to={`/en/news/${n.slug}`}>Read more</Link>}
 </Card>)}</div>{slug && <Link className="text-accent underline" to="/en/news">All news</Link>}</Shell>;
};

export const EnglishWiki = () => {
 const {slug} = useParams(); const q = useQuery({queryKey:["en","wiki"],queryFn:getWikiVerbetes});
 const items = slug ? (q.data ?? []).filter(x=>(x.dados.slug || x.id)===slug) : (q.data ?? []);
 return <Shell section="wiki"><Status loading={q.isLoading} error={q.isError} empty={!items.length}/>
 <div className={slug?"space-y-6":"grid md:grid-cols-2 gap-5"}>{items.map(x=>{const v=x.dados;const key=v.slug||x.id;return <Card key={x.id}>
 <p className="text-xs text-gold">{translatePublished(v.categoria)}</p>
 <h2 className="font-display text-xl"><Link to={`/en/wiki/${key}`}>{translatePublished(v.titulo)}</Link></h2>
 <Original value={v.resumo}/>
 {slug && <><p className="text-xs text-text-caption">Translation of the published wiki entry. Refer to the original for editorial discussions.</p>{v.secoes.map(s=><section key={s.id} className="space-y-3 border-t border-luxury-border pt-5"><h3 className="font-display text-lg" id={s.id}>{translatePublished(s.titulo)}</h3><div className="prose max-w-none" lang={isTranslated(s.corpo_md)?"en":"pt-BR"}><ReactMarkdown>{translatePublished(s.corpo_md)}</ReactMarkdown></div>{!isTranslated(s.corpo_md)&& <p className="text-xs text-text-caption">English translation pending.</p>}</section>)}{v.referencias?.map((r,i)=><p key={i}>{r.url?<External url={r.url}>{translatePublished(r.label)}</External>:translatePublished(r.label)}</p>)}<Link className="text-accent underline text-sm" to={v.slug?`/wiki/${v.slug}`:"/wiki"}>Original entry and discussion</Link></>}
 </Card>})}</div>{slug && <Link className="text-accent underline" to="/en/wiki">All entries</Link>}</Shell>;
};

export const EnglishPublications = () => {
 const q=useQuery({queryKey:["en","publications"],queryFn:getPublicacoes});
 const report={titulo:"Relatório APPGGs",ano:"2026",tipo:"Historical document",url:"https://drive.google.com/file/d/1NvgU8Lc1MPwEPTU-z5ZV6KOeXJ98EEfG/view"};
 const volume={titulo:"Caderno Gestão Pública em Rede — 1ª Edição",ano:"2025",tipo:"Caderno",url:"https://prefeitura.sp.gov.br/web/gestao/assessoria_de_carreiras_transversais"};
 const items=[report,volume,...(q.data??[]).filter(x=>x.titulo!==volume.titulo&&x.titulo!==report.titulo)];
 return <Shell section="publications"><Status loading={q.isLoading} error={q.isError} empty={false}/><p className="text-sm text-text-caption">Original documents may be in Portuguese.</p><div className="grid md:grid-cols-2 gap-5">{items.map((x,i)=><Card key={i}><p className="text-xs text-gold">{x.ano} · {translatePublished(x.tipo)}</p><h2 className="font-display text-xl">{translatePublished(x.titulo)}</h2>{x.url?<External url={x.url}>Open source document</External>:<Link className="text-sm text-accent underline" to="/publicacoes">Original publications</Link>}</Card>)}</div></Shell>;
};

export const EnglishLinks = () => {
 const q=useQuery({queryKey:["en","links"],queryFn:getLinksUteis});
 return <Shell section="useful-links"><Status loading={q.isLoading} error={q.isError} empty={!q.data?.length}/><div className="grid md:grid-cols-2 gap-5">{q.data?.map(x=><Card key={x.url}><p className="text-xs text-gold">{translatePublished(x.categoria)}</p><h2 className="font-display text-xl">{translatePublished(x.titulo)}</h2><Original value={x.descricao}/><External url={x.url}>Open website</External></Card>)}</div></Shell>;
};
export const EnglishWorld = () => {
 const q=useQuery({queryKey:["en","world"],queryFn:getAPPGGsMundo});
 return <Shell section="around-the-world"><Status loading={q.isLoading} error={q.isError} empty={!q.data?.length}/><div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">{q.data?.map(x=><Card key={x.nome}>{x.foto&&<figure><img src={x.foto} alt={x.nome} className="w-full aspect-[4/5] object-cover" loading="lazy"/>{x.credito&&<figcaption className="text-xs">Photo: {x.credito}</figcaption>}</figure>}<p className="text-xs text-gold">{translatePublished(x.pais)}</p><h2 className="font-display text-xl">{x.nome}</h2><Original value={x.cargo}/>{x.carreira&&<p className="text-xs">{x.carreira}</p>}<Original value={x.minibio}/>{x.url&&<External url={x.url}>Source</External>}</Card>)}</div></Shell>;
};
type MediaItem={titulo:string;resumo?:string;url:string;data:string;veiculo?:string;entrevistado?:string;cargo?:string};
const Media = ({section,loader}:{section:"clipping"|"interviews";loader:()=>Promise<MediaItem[]>}) => {
 const q=useQuery({queryKey:["en",section],queryFn:loader});
 return <Shell section={section}><Status loading={q.isLoading} error={q.isError} empty={!q.data?.length}/><div className="grid md:grid-cols-2 gap-5">{q.data?.map((x,i)=><Card key={x.url+i}><p className="text-xs text-gold">{x.veiculo??x.entrevistado} · {date(x.data)}</p><h2 className="font-display text-xl">{translatePublished(x.titulo)}</h2><Original value={x.resumo}/><External url={x.url}>Read original</External></Card>)}</div></Shell>;
};
export const EnglishClipping = () => <Media section="clipping" loader={getClipping}/>;
export const EnglishInterviews = () => <Media section="interviews" loader={getEntrevistas}/>;

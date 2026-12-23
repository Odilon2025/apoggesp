import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";
import SEO from "@/components/SEO";
import { getCasosAtuacao, getPlanos } from "@/lib/cms";
import { snapshot } from "@/data/snapshot";
import { translatePublished as t, isTranslated } from "@/lib/english";

const Text = ({value}:{value:string}) => <span lang={isTranslated(value) ? "en" : "pt-BR"}>{t(value)}{!isTranslated(value) && <small className="block text-text-caption" lang="en">English translation pending.</small>}</span>;
const Status = ({loading,empty}:{loading:boolean;empty:boolean}) => loading ? <p role="status">Loading…</p> : empty ? <p>No published records available.</p> : null;

export function EnglishResults() {
  const q=useQuery({queryKey:["public","cases"],queryFn:getCasosAtuacao});
  const [area,setArea]=useState("");
  const cases=q.data??[];
  const areas=Array.from(new Set(cases.map(c=>c.area)));
  const filtered=cases.filter(c=>!area||c.area===area);
  return <PageLayout><SEO title="Results and case studies | APOGESP" description="Documented contributions by APPGGs in São Paulo municipal government." path="/en/results"/>
    <PageHero label="Cross-cutting capacity" title="APPGGs in action" subtitle="Documented cases of collaboration with agencies, careers and teams of São Paulo City Hall."/>
    <section className="py-16 md:py-24 bg-card"><div className="container space-y-8">
      <h2 className="font-display text-3xl">State capacity in practice</h2>
      <p className="text-text-body">These cases describe joint work in planning, coordination, analysis, innovation and management across municipal policies.</p>
      <div className="flex flex-wrap gap-2">{["",...areas].map(a=><button key={a} type="button" className={"px-4 py-2 text-xs border "+(area===a?"bg-primary text-primary-foreground":"border-luxury-border text-text-body")} aria-pressed={area===a} onClick={()=>setArea(a)}>{a?t(a):"All"}</button>)}</div>
      <p className="text-sm text-text-caption">{filtered.length} documented cases</p><Status loading={q.isLoading} empty={!filtered.length}/>
      {filtered.map(c=><article key={c.titulo} className="border-b border-luxury-border p-6 md:p-8 space-y-5"><p className="text-xs uppercase tracking-wide text-gold"><Text value={c.area}/></p><h3 className="font-display text-xl"><Text value={c.titulo}/></h3><div className="grid md:grid-cols-3 gap-6">{[["Context",c.contexto],["APPGG collaboration",c.atuacao],["Collective results",c.resultados]].map(([label,value])=><div key={label}><h4 className="text-xs uppercase tracking-wide text-text-caption mb-2">{label}</h4><p className="text-sm leading-relaxed"><Text value={value}/></p></div>)}</div></article>)}
      <Link className="text-accent underline" to="/en/work">Explore institutional work plans</Link>
    </div></section></PageLayout>;
}

type Plan = {sigla:string;orgao:string;descricao:string;vigencia?:string;appggsNecessarios:number;projetos:{nome:string;descricao:string}[];destaques:string[];ambiental?:boolean};
export function EnglishPlans({environmental=false}:{environmental?:boolean}) {
  const q=useQuery({queryKey:["public","plans"],queryFn:getPlanos});
  const plans=(q.data??[] as Plan[]).filter((p:Plan)=>!environmental||p.ambiental) as Plan[];
  const total=plans.reduce((a,p)=>a+(p.projetos?.length??0),0);
  const required=plans.reduce((a,p)=>a+(p.appggsNecessarios??0),0);
  const title=environmental?"Environmental work plans":"Institutional work plans";
  return <PageLayout><SEO title={title+" | APOGESP"} description="Institutional plans and priority projects across municipal government." path={environmental?"/en/environmental-plans":"/en/work"}/>
    <PageHero label="Our work" title={title} subtitle={environmental?"Projects with an environmental dimension, including climate, housing, sustainable infrastructure and urban agriculture.":"The plans formalize agencies' demand for APPGGs and specify strategic projects, expected results and capabilities."}/>
    <section className="py-16 md:py-24"><div className="container max-w-4xl space-y-8">
      <div className="grid grid-cols-3 gap-4 text-center">{[[plans.length,"Agencies with plans"],[total,"Strategic projects"],[required,"APPGGs requested"]].map(([number,label])=><div key={label}><p className="font-display text-3xl">{number}</p><p className="text-xs text-text-caption">{label}</p></div>)}</div>
      <Status loading={q.isLoading} empty={!plans.length}/>
      {plans.map(p=><details key={p.sigla} className="border border-luxury-border p-6"><summary className="cursor-pointer"><span className="text-gold text-xs mr-3">{p.sigla}</span><span className="font-display text-lg"><Text value={p.orgao}/></span><span className="block text-xs text-text-caption mt-2">{p.projetos?.length??0} projects · {p.appggsNecessarios} APPGGs requested{snapshot.orgaos.find(x=>x.sigla===p.sigla.toUpperCase()) && " · "+snapshot.orgaos.find(x=>x.sigla===p.sigla.toUpperCase())!.n+" in post"}</span></summary>
        <div className="space-y-5 pt-5"><p className="text-sm leading-relaxed"><Text value={p.descricao}/></p><div className="flex flex-wrap gap-2">{p.destaques?.map(s=><span key={s} className="text-xs text-gold border border-luxury-border px-2 py-1"><Text value={s}/></span>)}</div><ul className="space-y-4">{p.projetos?.map((x,i)=><li key={i} className="border-t border-luxury-border pt-3"><h3 className="font-medium"><Text value={x.nome}/></h3><p className="text-sm text-text-body"><Text value={x.descricao}/></p></li>)}</ul></div></details>)}
      <p className="text-xs text-text-caption">Source: published institutional work plans. Requested staffing is not the same as actual staffing.</p>
      {!environmental && <Link to="/en/environmental-plans" className="text-accent underline">Environmental work plans</Link>}
    </div></section></PageLayout>;
}

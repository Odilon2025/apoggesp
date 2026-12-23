// Keep the language switch on the equivalent page, including published article slugs.
export const ptToEn: Record<string,string> = {
  "/": "/en",
  "/carreira#atlas-ppgg": "/en/career-atlas",
  "/carreira#marco-legal": "/en/legal-framework",
  "/diversidade": "/en/diversity",
  "/observatorio-evasoes": "/en/attrition",
  "/observatorio-estagio-probatorio": "/en/probation",
  "/orgaos-lotacoes": "/en/assignments",
  "/campanha-nomeacao": "/en/appointments",
  "/carreira": "/en/career",
  "/resultados": "/en/results",
  "/atuacao": "/en/results",
  "/planos-ambientais": "/en/environmental-plans",
  "/planos-atuacao": "/en/work",
  "/publicacoes": "/en/publications",
  "/wiki": "/en/wiki",
  "/links-uteis": "/en/useful-links",
  "/appggs-pelo-mundo": "/en/around-the-world",
  "/clipping": "/en/clipping",
  "/entrevistas": "/en/interviews",
  "/noticias": "/en/news",
  "/apogesp": "/en/about",
  "/contato": "/en/contact",
  "/campanha-salarial": "/en/priorities",
  "/integridade": "/en/themes/integrity",
  "/sustentabilidade": "/en/themes/sustainability",
  "/inovacao-tecnologica": "/en/themes/innovation",
  "/planejamento-gestao-fiscal": "/en/themes/fiscal",
  "/politicas-sociais": "/en/themes/social",
  "/habitacao-urbanismo-obras": "/en/themes/urban",
  "/desestatizacao-parcerias": "/en/themes/partnerships"
};
const enToPt = Object.fromEntries(Object.entries(ptToEn).filter(([pt])=>pt!=="/atuacao").map(([pt,en])=>[en,pt]));
enToPt["/en/knowledge"]="/publicacoes";
export const isEnglishPath = (path:string) => path === "/en" || path.startsWith("/en/");
export function equivalentLanguagePath(path:string):string {
 if (isEnglishPath(path)) {
  if (path.startsWith("/en/news/")) return path.replace("/en/news/","/noticias/");
  if (path.startsWith("/en/wiki/")) return /^\/en\/wiki\/[0-9a-f-]{36}$/i.test(path) ? "/wiki" : path.replace("/en/wiki/","/wiki/");
  return enToPt[path] ?? "/";
 }
 if (path.startsWith("/noticias/")) return path.replace("/noticias/","/en/news/");
 if (path.startsWith("/wiki/")) return path.replace("/wiki/","/en/wiki/");
 return ptToEn[path] ?? "/en";
}

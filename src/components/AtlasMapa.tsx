import { useMemo, useState } from "react";
import { ComposableMap, Geographies, Geography, Marker } from "react-simple-maps";
import raw from "@/data/atlasMapa.txt?raw";

type Item = { local: string; carreira: string; desc: string; eq: string; secao: number };

const WORLD = "/geo/world-50m.json";
const BR = "/geo/brazil-states.json";

// Nome no arquivo (PT) → nome no mapa-múndi (EN)
const PAIS: Record<string, string> = {
  França: "France", Espanha: "Spain", Portugal: "Portugal", "Reino Unido": "United Kingdom", Irlanda: "Ireland", Alemanha: "Germany",
  Itália: "Italy", "Países Baixos": "Netherlands", Malásia: "Malaysia", Índia: "India", Paquistão: "Pakistan", Bangladesh: "Bangladesh",
  "Sri Lanka": "Sri Lanka", Filipinas: "Philippines", Argentina: "Argentina", Chile: "Chile", Peru: "Peru", Colômbia: "Colombia",
  Canadá: "Canada", "Estados Unidos": "United States of America", México: "Mexico", Austrália: "Australia", "Nova Zelândia": "New Zealand",
  Quênia: "Kenya", Nigéria: "Nigeria", Japão: "Japan", "Coreia do Sul": "South Korea", China: "China", Indonésia: "Indonesia",
  Tailândia: "Thailand", Vietnã: "Vietnam", Nepal: "Nepal", Butão: "Bhutan", Grécia: "Greece", Polônia: "Poland", Bélgica: "Belgium",
  Áustria: "Austria", Finlândia: "Finland", Suécia: "Sweden", Noruega: "Norway", Dinamarca: "Denmark", Israel: "Israel", Marrocos: "Morocco",
  Tunísia: "Tunisia", Senegal: "Senegal", "Costa do Marfim": "Côte d'Ivoire", Camarões: "Cameroon", "África do Sul": "South Africa",
  Ruanda: "Rwanda", "Costa Rica": "Costa Rica", "República Dominicana": "Dominican Rep.", Taiwan: "Taiwan",
};
// Locais pequenos demais para o mapa: marcadores [lon, lat]
const PONTO: Record<string, [number, number]> = { Singapura: [103.8, 1.35], "Hong Kong": [114.2, 22.3], "União Europeia": [4.35, 50.85] };
const CIDADE: Record<string, [number, number]> = {
  "São Paulo (SP)": [-46.63, -23.55], "Niterói (RJ)": [-43.1, -22.88], "Belo Horizonte (MG)": [-43.94, -19.92], "Cuiabá (MT)": [-56.1, -15.6],
  "Várzea Grande (MT)": [-56.13, -15.65], "São José dos Campos (SP)": [-45.89, -23.18], "São Carlos (SP)": [-47.89, -22.01],
  "Sorocaba (SP)": [-47.46, -23.5], "Leme (SP)": [-47.39, -22.19], "Guararema (SP)": [-46.04, -23.41], "Petrópolis (RJ)": [-43.18, -22.51],
  "São Gonçalo (RJ)": [-43.05, -22.83], "Camaçari (BA)": [-38.32, -12.7], "Vila Velha (ES)": [-40.29, -20.33], "Natal (RN)": [-35.21, -5.79],
  "Rio Largo (AL)": [-35.84, -9.48], "Penedo (AL)": [-36.59, -10.29], "Fraiburgo (SC)": [-50.92, -27.03], "Itaguari (GO)": [-49.6, -15.92],
  "Itabaiana (SE)": [-37.43, -10.69], "Estância (SE)": [-37.44, -11.27], "Porto Nacional (TO)": [-48.42, -10.71], "Cândido de Abreu (PR)": [-51.33, -24.57], "Guaratuba (PR)": [-48.57, -25.88],
};

function parse(): Item[] {
  const out: Item[] = [];
  let secao = 0;
  for (const line of raw.split(/\r?\n/)) {
    const m = line.match(/^(\d)\.\s/);
    if (m) { secao = Number(m[1]); continue; }
    if (line.startsWith(". Carreiras")) { secao = 1; continue; }
    const c = line.split("\t");
    if (c.length < 4 || ["País", "Ente", "Município"].includes(c[0])) continue;
    out.push({ local: c[0].replace("*", "").trim(), carreira: c[1], desc: c[2], eq: c[3], secao });
  }
  return out;
}

export default function AtlasMapa() {
  const items = useMemo(parse, []);
  const [modo, setModo] = useState<"mundo" | "brasil">("mundo");
  const [tip, setTip] = useState<{ x: number; y: number; titulo: string; lista: Item[] } | null>(null);

  const porPais = useMemo(() => {
    const m: Record<string, Item[]> = {};
    items.filter((i) => i.secao === 1 || i.secao === 4).forEach((i) => {
      const k = PAIS[i.local] ?? i.local; (m[k] ||= []).push(i);
    });
    m["Brazil"] = items.filter((i) => i.local === "União");
    return m;
  }, [items]);
  const porEstado = useMemo(() => {
    const m: Record<string, Item[]> = {};
    items.filter((i) => i.secao === 2 && i.local !== "União").forEach((i) => (m[i.local] ||= []).push(i));
    return m;
  }, [items]);
  const municipios = items.filter((i) => i.secao === 3 && CIDADE[i.local]).filter((i, n, a) => a.findIndex((x) => x.local === i.local) === n);

  const show = (e: React.MouseEvent, titulo: string, lista: Item[]) => {
    const r = (e.currentTarget as Element).closest("[data-atlas]")!.getBoundingClientRect();
    setTip({ x: e.clientX - r.left, y: e.clientY - r.top, titulo, lista });
  };
  const fill = (has: boolean, potencial?: boolean) => (has ? (potencial ? "hsl(var(--gold) / 0.45)" : "hsl(var(--gold))") : "hsl(var(--muted))");
  const geoStyle = (has: boolean, potencial?: boolean) => ({
    default: { fill: fill(has, potencial), stroke: "hsl(var(--background))", strokeWidth: 0.4, outline: "none" },
    hover: { fill: has ? "hsl(var(--primary))" : "hsl(var(--muted))", stroke: "hsl(var(--background))", strokeWidth: 0.4, outline: "none", cursor: has ? "pointer" : "default" },
    pressed: { outline: "none" },
  });

  return (
    <div className="mb-16">
      <div className="flex flex-wrap items-center gap-3 mb-4">
        {(["mundo", "brasil"] as const).map((m) => (
          <button key={m} onClick={() => { setModo(m); setTip(null); }}
            className={`px-4 py-2 text-xs uppercase tracking-[0.15em] border ${modo === m ? "bg-primary text-primary-foreground border-primary" : "border-luxury-border text-text-body hover:border-gold"}`}>
            {m === "mundo" ? "Mundo" : "Brasil: estados e municípios"}
          </button>
        ))}
        <span className="text-xs text-text-body ml-auto flex items-center gap-4">
          {modo === "mundo" ? (<>
            <span className="flex items-center gap-1.5"><i className="inline-block w-3 h-3 bg-gold" />Carreira identificada</span>
            <span className="flex items-center gap-1.5"><i className="inline-block w-3 h-3 bg-gold/45" />Equivalente potencial</span>
          </>) : (<>
            <span className="flex items-center gap-1.5"><i className="inline-block w-3 h-3 bg-gold" />Estado</span>
            <span className="flex items-center gap-1.5"><i className="inline-block w-2.5 h-2.5 rounded-full bg-primary" />Município</span>
          </>)}
        </span>
      </div>
      <div data-atlas className="relative border border-luxury-border bg-background" onMouseLeave={() => setTip(null)}>
        {modo === "mundo" ? (
          <ComposableMap projectionConfig={{ scale: 150, center: [10, 8] }} height={430} style={{ width: "100%", height: "auto" }}>
              <Geographies geography={WORLD}>
                {({ geographies }) => geographies.map((g) => {
                  const nome = g.properties.name as string;
                  const lista = porPais[nome];
                  const potencial = lista?.every((i) => i.secao === 4);
                  return <Geography key={g.rsmKey} geography={g} style={geoStyle(!!lista, potencial)}
                    onMouseMove={(e) => lista ? show(e, nome === "Brazil" ? "Brasil — União" : lista[0].local, lista) : setTip(null)}
                    onClick={() => nome === "Brazil" && setModo("brasil")} />;
                })}
              </Geographies>
              {Object.entries(PONTO).map(([k, c]) => porPais[k] && (
                <Marker key={k} coordinates={c} onMouseMove={(e) => show(e, k, porPais[k])}>
                  <circle r={3} fill="hsl(var(--gold))" stroke="hsl(var(--primary))" strokeWidth={1} className="cursor-pointer" />
                </Marker>
              ))}
          </ComposableMap>
        ) : (
          <ComposableMap projection="geoMercator" projectionConfig={{ center: [-54, -17], scale: 600 }} height={560} style={{ width: "100%", height: "auto" }}>
            <Geographies geography={BR}>
              {({ geographies }) => geographies.map((g) => {
                const nome = g.properties.name as string;
                const lista = porEstado[nome];
                const nd = lista?.every((i) => i.eq === "Indeterminada");
                return <Geography key={g.rsmKey} geography={g} style={geoStyle(!!lista && !nd)}
                  onMouseMove={(e) => show(e, nome, lista ?? [])} />;
              })}
            </Geographies>
            {municipios.map((i) => (
              <Marker key={i.local} coordinates={CIDADE[i.local]} onMouseMove={(e) => show(e, i.local, items.filter((x) => x.secao === 3 && x.local === i.local))}>
                <circle r={i.eq === "Referência" ? 6 : 4} fill="hsl(var(--primary))" stroke="hsl(var(--background))" strokeWidth={1.2} className="cursor-pointer" />
              </Marker>
            ))}
          </ComposableMap>
        )}
        {tip && (
          <div className="pointer-events-none absolute z-10 w-72 bg-primary text-primary-foreground p-4 shadow-xl text-left"
            style={{ left: Math.min(tip.x + 14, 9999), top: tip.y + 14, transform: tip.x > 600 ? "translateX(-110%)" : undefined }}>
            <p className="font-display text-base mb-2">{tip.titulo}</p>
            {tip.lista.length === 0 ? <p className="text-xs opacity-80">Sem carreira equivalente registrada.</p> : tip.lista.map((i, n) => (
              <div key={n} className="border-t border-primary-foreground/20 pt-2 mt-2 first-of-type:border-0 first-of-type:mt-0 first-of-type:pt-0">
                <p className="text-sm font-medium">{i.carreira}</p>
                <p className="text-xs opacity-80 leading-relaxed mt-1">{i.desc}</p>
                <p className="text-[10px] uppercase tracking-[0.15em] text-gold mt-1">Equivalência: {i.eq}</p>
              </div>
            ))}
          </div>
        )}
      </div>
      <p className="mt-3 text-xs text-text-body">Passe o mouse sobre um país, estado ou município. No mapa-múndi, clique no Brasil para ver estados e municípios. Registros com asterisco na fonte são referências históricas a revalidar.</p>
    </div>
  );
}

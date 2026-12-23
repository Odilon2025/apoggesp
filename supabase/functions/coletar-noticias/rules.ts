export const normalize = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
export function allowedUrl(raw: string): string | null {
  try { const u = new URL(raw); if (u.protocol !== 'https:' || u.username || u.password || (u.port && u.port !== '443') || !(u.hostname === 'prefeitura.sp.gov.br' || u.hostname.endsWith('.prefeitura.sp.gov.br'))) return null;
    u.hash = ''; for (const k of [...u.searchParams.keys()]) if (k.startsWith('utm_')) u.searchParams.delete(k); return u.href;
  } catch { return null; }
}
export function relevant(text: string, names: {nome: string; orgao: string}[]): boolean {
  const t = normalize(text);
  if (/\b(ferias|licenca medica|licenca premio|diarias|folha de pagamento|aposentadoria|falecimento)\b/.test(t)) return false;
  return /\bappggs?\b|analistas? de politicas publicas e gestao governamental/.test(t) || names.some(n => t.includes(normalize(n.nome)) && new RegExp(`\\b${normalize(n.orgao).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).test(t) && /projeto|politica publica|programa|gestao|secretaria/.test(t));
}
export function rotation<T>(names: T[], cursor: number): T[] { return Array.from({length: Math.min(5,names.length)},(_,i)=>names[(cursor+i)%names.length]); }

export function staleRun(status: string, createdAt: string, now = Date.now()): boolean { return status === 'executando' && now - Date.parse(createdAt) >= 15 * 60 * 1000; }

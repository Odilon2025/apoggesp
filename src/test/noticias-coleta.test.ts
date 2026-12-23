import { describe, expect, it } from "vitest";
import { allowedUrl, relevant, rotation, staleRun } from "../../supabase/functions/coletar-noticias/rules";

describe("coleta de notícias", () => {
  it("permite reconhecer uma coleta interrompida sem repetir a geração", () => {
    const now = Date.parse("2026-12-23T12:30:00Z");
    expect(staleRun("executando", "2026-12-23T12:00:00Z", now)).toBe(true);
    expect(staleRun("executando", "2026-12-23T12:29:00Z", now)).toBe(false);
    expect(staleRun("concluido", "2026-12-23T12:00:00Z", now)).toBe(false);
  });
  it("aceita somente HTTPS no domínio da Prefeitura e subdomínios", () => {
    expect(allowedUrl("https://prefeitura.sp.gov.br/noticia#x")).toBe("https://prefeitura.sp.gov.br/noticia");
    expect(allowedUrl("https://capital.prefeitura.sp.gov.br/noticia")).toBeTruthy();
    for (const url of ["https://prefeitura.sp.gov.br.evil.com/x", "https://evil.com", "http://prefeitura.sp.gov.br/x", "https://user:pass@prefeitura.sp.gov.br", "https://prefeitura.sp.gov.br:444/x"]) expect(allowedUrl(url)).toBeNull();
  });
  it("usa cinco nomes em rodízio e cobre 195 em 39 dias", () => {
    const names = Array.from({ length: 195 }, (_, i) => i);
    expect(rotation(names, 193)).toEqual([193,194,0,1,2]);
    const cycle = Array.from({ length: 39 }, (_, i) => rotation(names, i * 5)).flat();
    expect(new Set(cycle).size).toBe(195);
  });
  it("rejeita atos rotineiros e homônimos sem órgão", () => {
    const names = [{ nome: "Pessoa Exemplo", orgao: "SEGES" }];
    expect(relevant("APPGG participa de projeto público", names)).toBe(true);
    expect(relevant("Pessoa Exemplo atua no programa da SEGES", names)).toBe(true);
    expect(relevant("Pessoa Exemplo lançou um projeto", names)).toBe(false);
    expect(relevant("Férias de APPGG na SEGES", names)).toBe(false);
  });
});
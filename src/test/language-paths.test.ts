import { describe, expect, it } from "vitest";
import { equivalentLanguagePath, ptToEn } from "@/lib/languagePaths";
describe("language navigation", () => {
 it("keeps the corresponding public page", () => {
   for (const [pt,en] of Object.entries(ptToEn)) {
     expect(equivalentLanguagePath(pt)).toBe(en);
     if(pt!=="/atuacao") expect(equivalentLanguagePath(en)).toBe(pt);
   }
 });
 it("preserves public article and wiki slugs", () => {
   expect(equivalentLanguagePath("/noticias/example")).toBe("/en/news/example");
   expect(equivalentLanguagePath("/en/news/example")).toBe("/noticias/example");
   expect(equivalentLanguagePath("/wiki/estrutura-da-carreira")).toBe("/en/wiki/estrutura-da-carreira");
 });
});

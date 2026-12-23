import {describe,it,expect} from "vitest";
import {translatePublished,isTranslated} from "@/lib/english";
import {equivalentLanguagePath,ptToEn} from "@/lib/languagePaths";
import translations from "@/data/enTranslations.json";
describe("English portal",()=>{
 it("includes the public translated editorial catalog",()=>{expect(Object.keys(translations).length).toBeGreaterThanOrEqual(925);for(const value of Object.values(translations))expect(value.trim()).not.toBe("");});
 it("keeps original text until an edited item has an approved translation",()=>{expect(translatePublished("Texto novo sem tradução")).toBe("Texto novo sem tradução");expect(isTranslated("Texto novo sem tradução")).toBe(false);expect(translatePublished("  Gestão Institucional  ")).toBe("Institutional Management");});
 it("keeps all public language-switch targets reversible",()=>{for(const [pt,en] of Object.entries(ptToEn)){expect(equivalentLanguagePath(pt)).toBe(en);if(pt!=="/atuacao")expect(equivalentLanguagePath(en)).toBe(pt);}});
});

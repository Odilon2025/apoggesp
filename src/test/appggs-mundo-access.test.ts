import { describe, expect, it } from "vitest";
import { createClient } from "@supabase/supabase-js";

const client = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY, { auth: { persistSession: false } });

describe("APPGGs pelo mundo — acesso público", () => {
  it("não permite que visitantes criem perfis", async () => {
    const { error } = await client.from("appggs_mundo").insert({ dados_rascunho: { nome: "Teste de acesso" } });
    expect(error?.code).toBe("42501");
  });

  it("não permite que visitantes leiam minibiografias em rascunho", async () => {
    const { error } = await client.from("appggs_mundo").select("dados_rascunho");
    expect(error?.code).toBe("42501");
  });
});
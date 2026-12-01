import { describe, expect, it } from "vitest";
import { createClient } from "@supabase/supabase-js";

const client = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY, { auth: { persistSession: false } });

describe("Publicação em lote — acesso público", () => {
  it("impede visitantes de publicar rascunhos", async () => {
    const { error } = await client.rpc("publish_cms_all", { _table: "appggs_mundo" });
    expect(error?.code).toBe("42501");
  });
});
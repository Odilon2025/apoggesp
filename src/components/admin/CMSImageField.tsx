import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

export default function CMSImageField({ value, onChange }: { value: string; onChange: (url: string) => void }) {
  const [uploading, setUploading] = useState(false);
  const upload = async (file: File) => {
    setUploading(true);
    try {
      const path = `appggs-mundo/${crypto.randomUUID()}.${file.name.split(".").pop()}`;
      const { error } = await supabase.storage.from("noticias").upload(path, file);
      if (error) throw error;
      onChange(supabase.storage.from("noticias").getPublicUrl(path).data.publicUrl);
    } catch (error) {
      toast({ title: "Erro ao enviar foto", description: error instanceof Error ? error.message : "Tente novamente." });
    } finally {
      setUploading(false);
    }
  };
  return (
    <div className="space-y-3">
      {value && <img src={value} alt="Prévia da foto" className="h-40 w-32 object-cover border border-luxury-border" />}
      <input aria-label="Enviar foto" type="file" accept="image/jpeg,image/png,image/webp" disabled={uploading} onChange={(e) => { const file = e.target.files?.[0]; if (file) void upload(file); }} className="block w-full text-sm text-text-body" />
      {uploading && <p role="status" className="text-sm text-text-caption">Enviando foto…</p>}
      <input aria-label="Endereço da foto" type="url" value={value} onChange={(e) => onChange(e.target.value)} className="w-full bg-transparent border border-luxury-border px-3 py-2 text-sm" />
    </div>
  );
}
import { createServerFn } from "@tanstack/react-start";
import { setResponseHeader, setResponseStatus } from "@tanstack/react-start/server";
import { protectedBriefingSchema } from "@/lib/submissions";
import { z } from "zod";

const resultSchema = z.object({ status: z.number(), token: z.string().uuid().optional(), id: z.string().uuid().optional() });

export const prepareBriefing = createServerFn({ method: "POST" }).handler(async () => {
  setResponseHeader("Cache-Control", "no-store");
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin.rpc("issue_contact_challenge");
  const parsed = resultSchema.safeParse(data);
  if (error || !parsed.success) return { ok: false as const };
  if (parsed.data.status === 429) {
    setResponseStatus(429);
    setResponseHeader("Retry-After", "60");
  }
  return parsed.data.token ? { ok: true as const, token: parsed.data.token } : { ok: false as const };
});

export const submitBriefing = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => input)
  .handler(async ({ data }) => {
    setResponseHeader("Cache-Control", "no-store");
    const validated = protectedBriefingSchema.safeParse(data);
    if (!validated.success) {
      setResponseStatus(400);
      return { ok: false as const, blocked: true, error: "Confira os campos e recarregue a página antes de enviar." };
    }
    const { challenge, website: _website, ...payload } = validated.data;
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: result, error } = await supabaseAdmin.rpc("accept_contact_submission", {
      p_token: challenge, p_phone: payload.whatsapp, p_payload: payload,
    });
    const parsed = resultSchema.safeParse(result);
    if (error || !parsed.success) {
      console.error("Contact submission storage unavailable");
      return { ok: false as const, blocked: false, error: "Não foi possível salvar seu contato no momento." };
    }
    if (parsed.data.status !== 200) {
      setResponseStatus(parsed.data.status);
      if (parsed.data.status === 429) setResponseHeader("Retry-After", "600");
      return { ok: false as const, blocked: true, error: parsed.data.status === 429
        ? "Muitos envios em sequência. Aguarde dez minutos antes de tentar novamente."
        : "Aguarde alguns segundos ou recarregue a página antes de enviar novamente." };
    }
    return { ok: true as const, id: parsed.data.id };
  });
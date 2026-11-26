import { createServerFn } from "@tanstack/react-start";
import { briefingSubmissionSchema } from "@/lib/submissions";

export const submitBriefing = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => briefingSubmissionSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: row, error } = await supabaseAdmin
      .from("contact_submissions")
      .insert({
        source_page: data.sourcePage,
        form_title: data.formTitle,
        name: data.name,
        company: data.company,
        whatsapp: data.whatsapp,
        segment: data.segment,
        details: data.details,
        whatsapp_message: data.whatsappMessage,
      })
      .select("id")
      .single();

    if (error || !row) {
      console.error("Failed to save contact submission:", error);
      return { ok: false as const, error: "Não foi possível salvar seu contato no momento." };
    }

    return { ok: true as const, id: row.id };
  });
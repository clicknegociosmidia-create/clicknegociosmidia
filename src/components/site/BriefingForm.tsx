import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { buildBriefingMessage, type BriefingEntry } from "@/lib/briefing";
import { whatsappLink } from "@/lib/site";

export type BriefingField =
  | { type: "text" | "tel" | "email" | "url"; name: string; label: string; placeholder?: string; required?: boolean; full?: boolean }
  | { type: "textarea"; name: string; label: string; placeholder?: string; required?: boolean }
  | { type: "select"; name: string; label: string; options: string[]; required?: boolean; full?: boolean }
  | { type: "checkboxes"; name: string; label: string; options: string[] };

export const CONTACT_FIELDS: BriefingField[] = [
  { type: "text", name: "nome", label: "Seu nome", required: true, placeholder: "Como podemos te chamar?" },
  { type: "text", name: "empresa", label: "Empresa", required: true, placeholder: "Nome do negócio" },
  { type: "tel", name: "whatsapp", label: "WhatsApp", required: true, placeholder: "(11) 90000-0000" },
  { type: "text", name: "segmento", label: "Segmento", placeholder: "Ex.: imobiliária, loja, clínica…" },
];

const fieldClass =
  "h-12 rounded-xl border-input bg-background/60 text-base placeholder:text-muted-foreground/70 focus-visible:ring-2";

type Props = {
  title: string;
  description?: string;
  fields: BriefingField[];
  submitLabel?: string;
};

export function BriefingForm({ title, description, fields, submitLabel = "Enviar briefing pelo WhatsApp" }: Props) {
  const [sending, setSending] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const entries: BriefingEntry[] = fields.map((f) => ({
      label: f.label,
      value:
        f.type === "checkboxes"
          ? data.getAll(f.name).map(String)
          : String(data.get(f.name) ?? "").slice(0, 2000),
    }));
    const message = buildBriefingMessage(title, entries);
    setSending(true);
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
    toast.success("Briefing pronto!", { description: "Confirme o envio na conversa do WhatsApp que abrimos." });
    setTimeout(() => setSending(false), 1500);
  }

  return (
    <form onSubmit={onSubmit} className="rounded-[1.75rem] border border-border bg-gradient-card p-6 shadow-card md:p-10">
      <div className="mb-8 space-y-2">
        <h3 className="font-display text-2xl font-extrabold md:text-3xl">{title}</h3>
        {description && <p className="text-muted-foreground">{description}</p>}
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {fields.map((f) => {
          const id = `${title}-${f.name}`.replace(/\s+/g, "-").toLowerCase();
          if (f.type === "textarea") {
            return (
              <div key={f.name} className="space-y-2 md:col-span-2">
                <Label htmlFor={id} className="font-semibold">{f.label}{f.required && <span className="text-primary"> *</span>}</Label>
                <Textarea id={id} name={f.name} required={f.required} placeholder={f.placeholder} maxLength={2000} rows={4} className="rounded-xl border-input bg-background/60 text-base focus-visible:ring-2" />
              </div>
            );
          }
          if (f.type === "select") {
            return (
              <div key={f.name} className={f.full ? "space-y-2 md:col-span-2" : "space-y-2"}>
                <Label htmlFor={id} className="font-semibold">{f.label}{f.required && <span className="text-primary"> *</span>}</Label>
                <select id={id} name={f.name} required={f.required} defaultValue="" className={`${fieldClass} w-full border px-3 outline-none focus-visible:ring-ring`}>
                  <option value="" disabled>Selecione…</option>
                  {f.options.map((o) => (
                    <option key={o} value={o} className="bg-popover text-popover-foreground">{o}</option>
                  ))}
                </select>
              </div>
            );
          }
          if (f.type === "checkboxes") {
            return (
              <fieldset key={f.name} className="space-y-3 md:col-span-2">
                <legend className="mb-3 text-sm font-semibold">{f.label}</legend>
                <div className="flex flex-wrap gap-2">
                  {f.options.map((o) => (
                    <label key={o} className="cursor-pointer">
                      <input type="checkbox" name={f.name} value={o} className="peer sr-only" />
                      <span className="inline-flex rounded-full border border-border bg-background/50 px-4 py-2 text-sm font-medium text-muted-foreground transition-colors peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-ring hover:border-primary/60">
                        {o}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            );
          }
          return (
            <div key={f.name} className={f.full ? "space-y-2 md:col-span-2" : "space-y-2"}>
              <Label htmlFor={id} className="font-semibold">{f.label}{f.required && <span className="text-primary"> *</span>}</Label>
              <Input id={id} name={f.name} type={f.type} required={f.required} placeholder={f.placeholder} maxLength={200} className={fieldClass} />
            </div>
          );
        })}
      </div>
      <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">Suas respostas abrem prontas no WhatsApp da Click. É só confirmar o envio.</p>
        <Button type="submit" variant="hero" size="lg" disabled={sending}>
          <Send /> {submitLabel}
        </Button>
      </div>
    </form>
  );
}

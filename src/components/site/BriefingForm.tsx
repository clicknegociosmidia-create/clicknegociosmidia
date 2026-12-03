import { Link, useLocation } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, ExternalLink, Send } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { buildBriefingMessage, type BriefingEntry } from "@/lib/briefing";
import { whatsappLink } from "@/lib/site";
import { prepareBriefing, submitBriefing } from "@/lib/submissions.functions";
import { PRIVACY_POLICY_VERSION, protectedBriefingSchema } from "@/lib/submissions";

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

export function BriefingForm({ title, description, fields, submitLabel = "Enviar pelo WhatsApp" }: Props) {
  const { pathname } = useLocation();
  const saveBriefing = useServerFn(submitBriefing);
  const prepare = useServerFn(prepareBriefing);
  const [challenge, setChallenge] = useState<string | null>(null);
  const submitting = useRef(false);
  useEffect(() => {
    let active = true;
    void prepare().then((result) => {
      if (active && result.ok) setChallenge(result.token);
    }).catch(() => { /* Submission explains unavailable protection without leaking errors. */ });
    return () => { active = false; };
  }, [prepare]);
  const [sending, setSending] = useState(false);
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting.current) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const entries: BriefingEntry[] = fields.map((f) => ({
      label: f.label,
      value:
        f.type === "checkboxes"
          ? data.getAll(f.name).map(String)
          : String(data.get(f.name) ?? "").slice(0, 2000),
    }));

    const name = String(data.get("nome") ?? "").trim().slice(0, 200);
    const company = String(data.get("empresa") ?? "").trim().slice(0, 200);
    const whatsapp = String(data.get("whatsapp") ?? "").trim().slice(0, 50);
    const segmentRaw = String(data.get("segmento") ?? "").trim().slice(0, 200);

    if (!name || !company || whatsapp.length < 8) {
      toast.error("Preencha nome, empresa e um WhatsApp válido.");
      return;
    }
    if (data.get("privacidade") !== "on") {
      toast.error("Marque a caixa de aceite da Política de Privacidade para enviar.");
      return;
    }

    const coreNames = new Set(["nome", "empresa", "whatsapp", "segmento"]);
    const details: Record<string, string | string[]> = {};
    for (const f of fields) {
      if (coreNames.has(f.name)) continue;
      if (f.type === "checkboxes") {
        const values = data.getAll(f.name).map((v) => String(v).trim()).filter(Boolean);
        if (values.length > 0) details[f.label] = values;
      } else {
        const val = String(data.get(f.name) ?? "").trim().slice(0, 2000);
        if (val) details[f.label] = val;
      }
    }

    const message = buildBriefingMessage(title, entries);
    const payload = protectedBriefingSchema.safeParse({
      sourcePage: pathname || "/", formTitle: title, name, company, whatsapp,
      segment: segmentRaw || null, details, whatsappMessage: message,
      privacyAccepted: true, privacyPolicyVersion: PRIVACY_POLICY_VERSION,
      challenge, website: String(data.get("website") ?? ""),
    });
    if (!payload.success) {
      toast.error(challenge ? "Confira os campos e informe um WhatsApp válido." : "Recarregue a página para enviar seu contato com segurança.");
      return;
    }
    const waUrl = whatsappLink(message);
    submitting.current = true;
    setSending(true);

    try {
      const res = await saveBriefing({
        data: payload.data,
      });

      if (res.ok) {
        setLastWhatsappUrl(waUrl);
        form.reset();
        window.open(waUrl, "_blank", "noopener,noreferrer");
        toast.success("Contato salvo!", { description: "Seus dados foram registrados e a conversa do WhatsApp foi preparada." });
        const next = await prepare();
        setChallenge(next.ok ? next.token : null);
      } else {
        if (res.blocked) { toast.error(res.error); return; }
        setLastWhatsappUrl(waUrl);
        window.open(waUrl, "_blank", "noopener,noreferrer");
        toast.error(res.error, { description: "Você ainda pode concluir o envio pelo WhatsApp." });
      }
    } catch {
      setLastWhatsappUrl(waUrl);
      window.open(waUrl, "_blank", "noopener,noreferrer");
      toast.error("Não foi possível salvar agora.", { description: "Você ainda pode concluir o envio pelo WhatsApp." });
    } finally {
      submitting.current = false;
      setSending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="rounded-[1.75rem] border border-border bg-gradient-card p-6 shadow-card md:p-10">
      <div className="sr-only" aria-hidden="true">
        <label>Website<input name="website" type="text" tabIndex={-1} autoComplete="off" maxLength={200} /></label>
      </div>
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
      <div className="mt-6">
        <label htmlFor={`${title}-privacidade`.replace(/\s+/g, "-").toLowerCase()} className="flex cursor-pointer items-start gap-3 text-sm text-muted-foreground">
          <input
            id={`${title}-privacidade`.replace(/\s+/g, "-").toLowerCase()}
            name="privacidade"
            type="checkbox"
            required
            className="mt-0.5 size-4 shrink-0 rounded border-input accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <span>
            Li e concordo com a{" "}
            <Link to="/privacidade" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-4 hover:text-primary/80">
              Política de Privacidade
            </Link>{" "}
            para o envio e atendimento do meu contato.<span className="text-primary"> *</span>
          </span>
        </label>
      </div>
      <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">Seu contato fica salvo com a Click e suas respostas já abrem prontas no WhatsApp.</p>
        <Button type="submit" variant="hero" size="lg" disabled={sending}>
          <Send /> {sending ? "Salvando…" : submitLabel}
        </Button>
      </div>
      {lastWhatsappUrl && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary/30 bg-primary/5 px-5 py-4 text-sm">
          <span className="flex items-center gap-2 font-medium text-foreground">
            <CheckCircle2 className="size-4 shrink-0 text-primary" />
            Recebemos seu contato. Caso o WhatsApp não tenha aberto automaticamente:
          </span>
          <a href={lastWhatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-primary underline underline-offset-4">
            Abrir WhatsApp <ExternalLink className="size-3.5" />
          </a>
        </div>
      )}
    </form>
  );
}

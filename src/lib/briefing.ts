export type BriefingEntry = { label: string; value: string | string[] | undefined };

/** Builds the WhatsApp text sent to the Click sales team. Empty answers are skipped. */
export function buildBriefingMessage(title: string, entries: BriefingEntry[]): string {
  const lines = entries
    .map(({ label, value }) => {
      const text = Array.isArray(value)
        ? value.map((v) => v.trim()).filter(Boolean).join(", ")
        : (value ?? "").trim();
      return text ? `*${label}:* ${text}` : null;
    })
    .filter((line): line is string => line !== null);

  return [`*${title}*`, "Enviado pelo site da Click Negócios Mídia", "", ...lines].join("\n");
}

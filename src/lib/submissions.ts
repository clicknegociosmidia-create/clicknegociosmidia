import { z } from "zod";

const detailValueSchema = z.union([
  z.string().trim().max(2000),
  z.array(z.string().trim().max(200)).max(30),
]);

export const briefingSubmissionSchema = z.object({
  sourcePage: z.string().trim().min(1).max(100),
  formTitle: z.string().trim().min(1).max(120),
  name: z.string().trim().min(1, "Informe seu nome.").max(200),
  company: z.string().trim().min(1, "Informe o nome da empresa.").max(200),
  whatsapp: z.string().trim().max(50).regex(/^[+\d\s().-]+$/, "Informe um WhatsApp válido.").transform((value) => value.replace(/\D/g, "")).refine((value) => value.length >= 10 && value.length <= 15, "Informe um WhatsApp válido."),
  segment: z.string().trim().max(200).nullable(),
  details: z.record(z.string().trim().min(1).max(120), detailValueSchema),
  whatsappMessage: z.string().trim().min(1).max(5000),
});

export type BriefingSubmissionInput = z.infer<typeof briefingSubmissionSchema>;

export const protectedBriefingSchema = briefingSubmissionSchema.extend({
  challenge: z.string().uuid(),
  website: z.string().max(200).refine((value) => value === "", "Não foi possível enviar. Recarregue a página."),
});
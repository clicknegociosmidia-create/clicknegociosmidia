import { describe, expect, it } from "vitest";
import { briefingSubmissionSchema } from "./submissions";

describe("briefingSubmissionSchema", () => {
  it("accepts a valid submission with details", () => {
    const parsed = briefingSubmissionSchema.parse({
      sourcePage: "/contato",
      formTitle: "Contato — Click Negócios Mídia",
      name: "Ana Silva",
      company: "Padaria Central",
      whatsapp: "(11) 99999-0000",
      segment: "Alimentação",
      details: {
        "Serviço de interesse": "Click Vídeo",
        "Recursos desejados": ["Formulário", "Integração com WhatsApp"],
      },
      whatsappMessage: "*Contato*\n*Seu nome:* Ana Silva",
    });

    expect(parsed.name).toBe("Ana Silva");
    expect(parsed.segment).toBe("Alimentação");
  });

  it("rejects empty name or invalid whatsapp", () => {
    expect(() =>
      briefingSubmissionSchema.parse({
        sourcePage: "/contato",
        formTitle: "Contato",
        name: "   ",
        company: "Empresa",
        whatsapp: "123",
        segment: null,
        details: {},
        whatsappMessage: "msg",
      }),
    ).toThrow();
  });
});
import { describe, expect, it } from "vitest";
import { briefingSubmissionSchema, PRIVACY_POLICY_VERSION, protectedBriefingSchema } from "./submissions";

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
      privacyAccepted: true,
      privacyPolicyVersion: PRIVACY_POLICY_VERSION,
    });

    expect(parsed.name).toBe("Ana Silva");
    expect(parsed.segment).toBe("Alimentação");
    expect(parsed.privacyAccepted).toBe(true);
    expect(parsed.privacyPolicyVersion).toBe(PRIVACY_POLICY_VERSION);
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
        privacyAccepted: true,
        privacyPolicyVersion: PRIVACY_POLICY_VERSION,
      }),
    ).toThrow();
  });
});

const valid = {
  sourcePage: "/contato", formTitle: "Contato", name: "Ana", company: "Padaria",
  whatsapp: "(11) 99999-0000", segment: null, details: {}, whatsappMessage: "Contato",
  privacyAccepted: true, privacyPolicyVersion: PRIVACY_POLICY_VERSION,
  challenge: "ab735f78-cf49-49f6-a7e5-a0cfec028fb3", website: "",
};
it("rejects a populated honeypot before submission", () => {
  expect(protectedBriefingSchema.safeParse({ ...valid, website: "https://spam.example" }).success).toBe(false);
});
it("requires a server-issued challenge", () => {
  expect(protectedBriefingSchema.safeParse({ ...valid, challenge: "" }).success).toBe(false);
});
it("normalizes the phone so formatting cannot bypass per-phone limits", () => {
  expect(protectedBriefingSchema.parse(valid).whatsapp).toBe("11999990000");
});
it("rejects phone text instead of a number", () => {
  expect(protectedBriefingSchema.safeParse({ ...valid, whatsapp: "not-a-phone" }).success).toBe(false);
});
it("rejects submission without privacy policy acceptance", () => {
  expect(protectedBriefingSchema.safeParse({ ...valid, privacyAccepted: false }).success).toBe(false);
});
it("rejects submission without privacy policy version", () => {
  expect(protectedBriefingSchema.safeParse({ ...valid, privacyPolicyVersion: "" }).success).toBe(false);
});
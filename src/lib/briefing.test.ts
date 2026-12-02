import { describe, expect, it } from "vitest";
import { buildBriefingMessage } from "./briefing";
import { whatsappLink, WHATSAPP_NUMBER } from "./site";
import { filterPortfolio, PORTFOLIO_ITEMS } from "./portfolio";

describe("WhatsApp da Click", () => {
  it("abre o número (11) 92005-0061 com a mensagem codificada", () => {
    expect(WHATSAPP_NUMBER).toBe("5511920050061");
    expect(whatsappLink("Olá, Click!")).toBe(
      "https://wa.me/5511920050061?text=Ol%C3%A1%2C%20Click!",
    );
  });
});

describe("Briefing", () => {
  it("inclui o título e as respostas preenchidas, pulando as vazias", () => {
    const msg = buildBriefingMessage("Briefing — Click Site", [
      { label: "Nome", value: "Ana" },
      { label: "Site atual", value: "  " },
      { label: "Páginas", value: ["Portfólio", "Contato"] },
    ]);
    expect(msg).toContain("*Briefing — Click Site*");
    expect(msg).toContain("*Nome:* Ana");
    expect(msg).toContain("*Páginas:* Portfólio, Contato");
    expect(msg).not.toContain("Site atual");
  });
});

describe("Portfólio", () => {
  it("só traz os projetos reais já entregues, cada um com arquivo próprio", () => {
    expect(PORTFOLIO_ITEMS.map((i) => i.id)).toEqual([
      "combustivel-certo",
      "modelo-video-promocional",
      "modelo-ugc",
    ]);
    for (const item of PORTFOLIO_ITEMS) {
      expect(item.image).toMatch(/\.(jpe?g|png|webp)$/i);
      if (item.video) expect(item.video).toMatch(/\.mp4$/i);
    }
  });
  it("filtra por categoria", () => {
    const items = [
      { id: "1", title: "A", category: "sites" as const },
      { id: "2", title: "B", category: "apps" as const },
    ];
    expect(filterPortfolio(items, "apps").map((i) => i.id)).toEqual(["2"]);
    expect(filterPortfolio(items, "todos")).toHaveLength(2);
  });
});

describe("Oferta Click Vídeo Express", () => {
  it("custa R$ 97,00 e o vídeo tem até 15 segundos", async () => {
    const { CLICK_EXPRESS, clickExpressMessage } = await import("./site");
    expect(CLICK_EXPRESS.price).toBe("R$ 97,00");
    expect(CLICK_EXPRESS.maxSeconds).toBe(15);
    expect(clickExpressMessage("Imóvel")).toContain("R$ 97,00");
    expect(clickExpressMessage("Imóvel")).toContain("Quero divulgar: Imóvel.");
  });
});

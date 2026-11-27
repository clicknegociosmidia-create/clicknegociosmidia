import { describe, expect, it } from "vitest";
import { Route as PrivacyRoute } from "@/routes/privacidade";
import { Route as TermsRoute } from "@/routes/termos";

type RouteHead = {
  meta: Array<Record<string, string | undefined>>;
  links: Array<{ rel: string; href: string }>;
};

function headOf(route: { options: { head?: () => RouteHead } }): RouteHead {
  const head = route.options.head;
  if (!head) throw new Error("route is missing head()");
  return head();
}

const titleOf = (head: RouteHead) => head.meta.find((m) => m["title"])?.["title"];

describe("legal pages", () => {
  const privacy = headOf(PrivacyRoute as unknown as { options: { head?: () => RouteHead } });
  const terms = headOf(TermsRoute as unknown as { options: { head?: () => RouteHead } });

  it("gives each legal page its own unique title", () => {
    expect(titleOf(privacy)).toContain("Política de Privacidade");
    expect(titleOf(terms)).toContain("Termos e Condições");
    expect(titleOf(privacy)).not.toBe(titleOf(terms));
  });

  it("points each canonical at the page itself", () => {
    expect(privacy.links).toContainEqual({
      rel: "canonical",
      href: "https://clicknegociosmidia.lovable.app/privacidade",
    });
    expect(terms.links).toContainEqual({
      rel: "canonical",
      href: "https://clicknegociosmidia.lovable.app/termos",
    });
  });

  it("lists both legal pages in the sitemap", () => {
    expect((PrivacyRoute.options as { staticData?: { sitemap: boolean } }).staticData?.sitemap).toBe(true);
    expect((TermsRoute.options as { staticData?: { sitemap: boolean } }).staticData?.sitemap).toBe(true);
  });
});

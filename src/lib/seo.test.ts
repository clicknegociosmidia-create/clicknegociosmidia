import { describe, expect, it } from "vitest";
import { canonicalLink, ORGANIZATION_JSON_LD, shareMeta, SHARE_IMAGE_URL } from "./seo";
import { sitemapXML } from "./sitemap";

describe("shareMeta", () => {
  it("points og:url at the page itself on the published domain", () => {
    const url = shareMeta("/videos").find((m) => "property" in m && m.property === "og:url");
    expect(url?.content).toBe("https://clicknegociosmidia.lovable.app/videos");
  });
  it("uses the same absolute logo image for og:image and twitter:image", () => {
    const meta = shareMeta("/");
    const og = meta.find((m) => "property" in m && m.property === "og:image");
    const tw = meta.find((m) => "name" in m && m.name === "twitter:image");
    expect(SHARE_IMAGE_URL.startsWith("https://clicknegociosmidia.lovable.app/media/")).toBe(true);
    expect(og?.content).toBe(SHARE_IMAGE_URL);
    expect(tw?.content).toBe(SHARE_IMAGE_URL);
  });
});

describe("SEO indexing helpers", () => {
  it("builds self-referencing canonical links on the published domain", () => {
    expect(canonicalLink("/sites")).toEqual([
      { rel: "canonical", href: "https://clicknegociosmidia.lovable.app/sites" },
    ]);
  });

  it("exposes Organization JSON-LD with official sameAs social profiles", () => {
    expect(ORGANIZATION_JSON_LD["@type"]).toBe("Organization");
    for (const href of [
      "https://www.facebook.com/clicknegociosmidia/",
      "https://www.instagram.com/clicknegociosmidia/",
      "https://www.youtube.com/@clicknegociosmidia-oficial",
      "https://www.tiktok.com/@clicknegociosmidia",
    ]) {
      expect(ORGANIZATION_JSON_LD.sameAs).toContain(href);
    }
  });

  it("generates valid sitemap XML for public paths", () => {
    const xml = sitemapXML("https://clicknegociosmidia.lovable.app", [{ path: "/" }, { path: "/videos" }]);
    expect(xml).toContain("<loc>https://clicknegociosmidia.lovable.app/</loc>");
    expect(xml).toContain("<loc>https://clicknegociosmidia.lovable.app/videos</loc>");
  });
});

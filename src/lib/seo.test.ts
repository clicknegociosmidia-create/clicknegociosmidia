import { describe, expect, it } from "vitest";
import { shareMeta, SHARE_IMAGE_URL } from "./seo";

describe("shareMeta", () => {
  it("points og:url at the page itself on the published domain", () => {
    const url = shareMeta("/videos").find((m) => "property" in m && m.property === "og:url");
    expect(url?.content).toBe("https://clicknegociosmidia.lovable.app/videos");
  });
  it("uses the same absolute logo image for og:image and twitter:image", () => {
    const meta = shareMeta("/");
    const og = meta.find((m) => "property" in m && m.property === "og:image");
    const tw = meta.find((m) => "name" in m && m.name === "twitter:image");
    expect(SHARE_IMAGE_URL.startsWith("https://clicknegociosmidia.lovable.app/__l5e/assets-v1/")).toBe(true);
    expect(og?.content).toBe(SHARE_IMAGE_URL);
    expect(tw?.content).toBe(SHARE_IMAGE_URL);
  });
});

import { describe, expect, it } from "vitest";
import { assetUrl } from "@/lib/assets";

describe("assetUrl", () => {
  it("makes CDN pointers absolute so they load outside Lovable hosting", () => {
    expect(assetUrl({ url: "/__l5e/assets-v1/abc/logo.png" })).toBe(
      "https://clicknegociosmidia.lovable.app/__l5e/assets-v1/abc/logo.png",
    );
  });
});

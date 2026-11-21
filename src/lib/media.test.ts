import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { MEDIA } from "@/lib/media";
import { PORTFOLIO_ITEMS } from "@/lib/portfolio";

describe("site media", () => {
  it("every media path is a local file inside public/", () => {
    for (const path of Object.values(MEDIA)) {
      expect(path.startsWith("/media/")).toBe(true);
      expect(existsSync(join(process.cwd(), "public", path))).toBe(true);
    }
  });
  it("portfolio images and videos never point at Lovable hosting", () => {
    for (const item of PORTFOLIO_ITEMS) {
      for (const url of [item.image, item.video]) {
        if (url) expect(url).not.toMatch(/__l5e|lovable\.app/);
      }
    }
  });
});

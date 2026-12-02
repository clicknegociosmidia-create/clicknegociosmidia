import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SOCIAL_PROFILES } from "@/lib/site";
import { SocialLinks } from "./SocialLinks";

describe("SocialLinks", () => {
  it("opens every official social profile at the address given by the owner", () => {
    render(<SocialLinks email={false} />);

    for (const { label, href } of SOCIAL_PROFILES) {
      const link = screen.getByRole("link", { name: label });
      expect(link).toHaveAttribute("href", href);
      expect(link).toHaveAttribute("target", "_blank");
    }

    expect(screen.queryByRole("link", { name: "E-mail" })).toBeNull();
  });

  it("adds the e-mail bubble when email is enabled", () => {
    render(<SocialLinks />);

    expect(screen.getByRole("link", { name: "E-mail" })).toHaveAttribute(
      "href",
      "mailto:clicknegociosmidia@gmail.com",
    );
  });
});

import { Facebook, Instagram, Mail, Youtube } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { EMAIL, SOCIAL_PROFILES, type SocialKey } from "@/lib/site";
import { cn } from "@/lib/utils";
import { TikTokIcon } from "./TikTokIcon";

const SOCIAL_ICONS: Record<SocialKey, ComponentType<SVGProps<SVGSVGElement>>> = {
  facebook: Facebook,
  instagram: Instagram,
  youtube: Youtube,
  tiktok: TikTokIcon,
};

type Props = {
  /** Include the e-mail bubble after the social profiles. */
  email?: boolean;
  /** "md" matches the footer bubbles; "sm" fits the header bar. */
  size?: "sm" | "md";
  className?: string;
};

/** Bubbles linking to every official social profile, shared by the header and the footer. */
export function SocialLinks({ email = true, size = "md", className }: Props) {
  const bubble = size === "sm" ? "h-9 w-9" : "h-10 w-10";
  const icon = size === "sm" ? "h-4 w-4" : "h-5 w-5";
  const bubbleClass = cn(
    "flex items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-110",
    bubble,
  );

  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      {SOCIAL_PROFILES.map(({ key, label, href }) => {
        const Icon = SOCIAL_ICONS[key];
        return (
          <a
            key={key}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className={bubbleClass}
          >
            <Icon className={icon} />
          </a>
        );
      })}
      {email && (
        <a href={`mailto:${EMAIL}`} aria-label="E-mail" title="E-mail" className={bubbleClass}>
          <Mail className={icon} />
        </a>
      )}
    </div>
  );
}

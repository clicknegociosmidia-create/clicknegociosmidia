import { MEDIA } from "@/lib/media";
import { BRAND, SITE_URL } from "@/lib/site";

/** Absolute URL of the 1200x630 share image (logo) used in social link previews. */
export const SHARE_IMAGE_URL = `${SITE_URL}${MEDIA.shareImage}`;

/** Canonical link entry for a leaf route's head().links (never use on __root). */
export function canonicalLink(path: string) {
  return [{ rel: "canonical", href: `${SITE_URL}${path}` }];
}

/** Organization structured data (JSON-LD) with official social profiles for entity verification. */
export const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: BRAND,
  url: SITE_URL,
  logo: `${SITE_URL}${MEDIA.logo}`,
  email: "clicknegociosmidia@gmail.com",
  telephone: "+55-11-92005-0061",
  sameAs: [
    "https://www.facebook.com/clicknegociosmidia/",
    "https://www.instagram.com/clicknegociosmidia/",
  ],
} as const;

/** Link-preview tags (URL + logo image) for a page; spread into a leaf route's head().meta. */
export function shareMeta(path: string) {
  const url = `${SITE_URL}${path}`;
  return [
    { property: "og:url", content: url },
    { property: "og:site_name", content: BRAND },
    { property: "og:image", content: SHARE_IMAGE_URL },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: `Logotipo da ${BRAND}` },
    { name: "twitter:image", content: SHARE_IMAGE_URL },
  ];
}

import { assetUrl } from "@/lib/assets";
import shareImage from "@/assets/click-negocios-midia-compartilhar.jpg.asset.json";
import { BRAND, SITE_URL } from "@/lib/site";

/** Absolute URL of the 1200x630 share image (logo) used in social link previews. */
export const SHARE_IMAGE_URL = assetUrl(shareImage);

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

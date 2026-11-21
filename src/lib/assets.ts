import { SITE_URL } from "@/lib/site";

/**
 * Absolute URL for a Lovable CDN asset pointer. The pointer's relative
 * `/__l5e/...` path only resolves on Lovable hosting, so prefixing the
 * published Lovable domain keeps media working on other hosts (e.g. Vercel).
 */
export function assetUrl(pointer: { url: string }): string {
  return pointer.url.startsWith("http") ? pointer.url : `${SITE_URL}${pointer.url}`;
}

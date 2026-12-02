export const WHATSAPP_NUMBER = "5511920050061";
export const WHATSAPP_DISPLAY = "(11) 92005-0061";
export const BRAND = "Click Negócios Mídia";
export const SITE_URL = "https://clicknegociosmidia.lovable.app";

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WA_MESSAGES = {
  geral: "Olá, Click Negócios Mídia! Quero conversar sobre soluções para o meu negócio.",
  video: "Olá, Click! Quero um orçamento de vídeo promocional para minha empresa.",
  reels: "Olá, Click! Quero vídeos verticais (Reels) para as redes sociais da minha empresa.",
  ads: "Olá, Click! Quero criativos para campanhas de anúncios.",
  ugc: "Olá, Click! Tenho interesse em roteiros e vídeos no estilo UGC.",
  social: "Olá, Click! Quero planejamento e criação de conteúdo para redes sociais.",
  site: "Olá, Click! Quero solicitar um site institucional para minha empresa.",
  landing: "Olá, Click! Quero criar minha landing page.",
  app: "Olá, Click! Quero desenvolver um aplicativo para o meu negócio.",
} as const;

export type ServiceKey =
  | "video"
  | "reels"
  | "ads"
  | "ugc"
  | "social"
  | "site"
  | "landing"
  | "app";

export type Service = {
  key: ServiceKey;
  name: string;
  short: string;
  group: "audiovisual" | "digital";
  to: "/videos" | "/sites" | "/landing-pages" | "/aplicativos";
};

export const SERVICES: Service[] = [
  { key: "video", name: "Click Vídeo", short: "Vídeos promocionais, institucionais, comerciais e demonstrativos.", group: "audiovisual", to: "/videos" },
  { key: "reels", name: "Click Reels", short: "Vídeos verticais criados para as redes sociais.", group: "audiovisual", to: "/videos" },
  { key: "ads", name: "Click Ads", short: "Criativos para campanhas publicitárias.", group: "audiovisual", to: "/videos" },
  { key: "ugc", name: "Click UGC", short: "Roteiros e vídeos no estilo User Generated Content.", group: "audiovisual", to: "/videos" },
  { key: "social", name: "Click Social", short: "Planejamento e criação de conteúdos para redes sociais.", group: "audiovisual", to: "/videos" },
  { key: "site", name: "Click Site", short: "Sites institucionais responsivos.", group: "digital", to: "/sites" },
  { key: "landing", name: "Click Landing", short: "Landing pages e páginas de vendas.", group: "digital", to: "/landing-pages" },
  { key: "app", name: "Click App", short: "Aplicativos e soluções digitais personalizados.", group: "digital", to: "/aplicativos" },
];

export const EMAIL = "clicknegociosmidia@gmail.com";

/** Redes sociais oficiais — fonte única para rodapé, SEO e futuras páginas. */
export type SocialKey = "facebook" | "instagram" | "youtube" | "tiktok";

export const SOCIAL_PROFILES: { key: SocialKey; label: string; href: string }[] = [
  { key: "facebook", label: "Facebook", href: "https://www.facebook.com/clicknegociosmidia/" },
  { key: "instagram", label: "Instagram", href: "https://www.instagram.com/clicknegociosmidia/" },
  { key: "youtube", label: "YouTube", href: "https://www.youtube.com/@clicknegociosmidia-oficial" },
  { key: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@clicknegociosmidia" },
];

export const NAV_LINKS = [
  { to: "/videos", label: "Vídeos" },
  { to: "/sites", label: "Sites" },
  { to: "/landing-pages", label: "Landing Pages" },
  { to: "/aplicativos", label: "Aplicativos" },
  { to: "/portfolio", label: "Portfólio" },
  { to: "/contato", label: "Contato" },
] as const;

/** Oferta real informada pelo cliente — não alterar preço sem confirmação. */
export const CLICK_EXPRESS = {
  name: "Click Vídeo Express",
  price: "R$ 97,00",
  maxSeconds: 15,
  description: "Criamos um vídeo promocional de até 15 segundos para divulgar seu produto ou serviço nas redes sociais.",
  categories: ["Produto", "Loja ou comércio", "Imóvel", "Serviço profissional", "Outro negócio"],
} as const;

export function clickExpressMessage(category?: string): string {
  const base = `Olá, Click! Quero o ${CLICK_EXPRESS.name} por ${CLICK_EXPRESS.price} — vídeo promocional de até ${CLICK_EXPRESS.maxSeconds} segundos.`;
  return category ? `${base} Quero divulgar: ${category}.` : base;
}

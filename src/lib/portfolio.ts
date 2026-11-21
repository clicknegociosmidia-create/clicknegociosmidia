import { MEDIA } from "@/lib/media";

export type PortfolioCategory = "videos" | "reels-ugc" | "sites" | "landing" | "apps";

export const PORTFOLIO_FILTERS: { key: PortfolioCategory | "todos"; label: string }[] = [
  { key: "todos", label: "Todos" },
  { key: "videos", label: "Vídeos promocionais" },
  { key: "reels-ugc", label: "Reels e UGC" },
  { key: "sites", label: "Sites institucionais" },
  { key: "landing", label: "Landing pages" },
  { key: "apps", label: "Aplicativos" },
];

export type PortfolioItem = {
  id: string;
  title: string;
  category: PortfolioCategory;
  description?: string;
  /** Image URL (cover/thumbnail) */
  image?: string;
  /** Video file URL or embed URL (YouTube/Vimeo) */
  video?: string;
  /** External link to the live project */
  link?: string;
};

/**
 * Real projects only. Add each delivered project here with its image, video or link.
 * Never add invented clients or works.
 */
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "combustivel-certo",
    title: "Combustível Certo",
    category: "apps",
    description:
      "Aplicativo que compara etanol e gasolina e mostra qual compensa mais para o seu veículo, com dicas personalizadas.",
    image: MEDIA.combustivelCertoCapa,
    link: "https://combustvelcerto.vercel.app/",
  },
  {
    id: "modelo-video-promocional",
    title: "Vídeo promocional de até 15 segundos",
    category: "videos",
    description:
      "Exemplo de vídeo vertical para divulgar produto, loja ou serviço nas redes sociais.",
    image: MEDIA.promocionalPoster,
    video: MEDIA.promocionalVideo,
  },
  {
    id: "modelo-ugc",
    title: "Reels no estilo UGC",
    category: "reels-ugc",
    description: "Exemplo de vídeo UGC: produto ou serviço apresentado do jeito que o cliente fala dele.",
    image: MEDIA.ugcPoster,
    video: MEDIA.ugcVideo,
  },
];

export function filterPortfolio(
  items: PortfolioItem[],
  filter: PortfolioCategory | "todos",
): PortfolioItem[] {
  return filter === "todos" ? items : items.filter((item) => item.category === filter);
}

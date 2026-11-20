import modeloUgcPoster from "@/assets/modelo-ugc-poster.jpg.asset.json";
import modeloUgcVideo from "@/assets/modelo-ugc.mp4.asset.json";
import modeloPromocionalPoster from "@/assets/modelo-video-promocional-poster.jpg.asset.json";
import modeloPromocionalVideo from "@/assets/modelo-video-promocional.mp4.asset.json";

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
    id: "modelo-video-promocional",
    title: "Modelo de vídeo promocional",
    category: "videos",
    description:
      "Exemplo de vídeo promocional de até 15 segundos para divulgar seu produto, loja ou serviço nas redes sociais.",
    image: modeloPromocionalPoster.url,
    video: modeloPromocionalVideo.url,
  },
  {
    id: "modelo-ugc",
    title: "Modelo de vídeo UGC",
    category: "reels-ugc",
    description: "Exemplo de vídeo no estilo UGC para divulgar produtos e serviços nas redes sociais.",
    image: modeloUgcPoster.url,
    video: modeloUgcVideo.url,
  },
];

export function filterPortfolio(
  items: PortfolioItem[],
  filter: PortfolioCategory | "todos",
): PortfolioItem[] {
  return filter === "todos" ? items : items.filter((item) => item.category === filter);
}

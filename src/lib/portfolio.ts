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
export const PORTFOLIO_ITEMS: PortfolioItem[] = [];

export function filterPortfolio(
  items: PortfolioItem[],
  filter: PortfolioCategory | "todos",
): PortfolioItem[] {
  return filter === "todos" ? items : items.filter((item) => item.category === filter);
}

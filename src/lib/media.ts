/**
 * Site media served from the project's own `public/media/` folder, so the
 * logo, videos and covers load on any host (Lovable, Vercel) with no external dependency.
 */
export const MEDIA = {
  logo: "/media/logo-click-negocios-midia.png",
  shareImage: "/media/click-negocios-midia-compartilhar.jpg",
  combustivelCertoCapa: "/media/combustivel-certo-capa.png",
  promocionalPoster: "/media/modelo-video-promocional-poster.jpg",
  promocionalVideo: "/media/modelo-video-promocional.mp4",
  ugcPoster: "/media/modelo-ugc-poster.jpg",
  ugcVideo: "/media/modelo-ugc.mp4",
} as const;

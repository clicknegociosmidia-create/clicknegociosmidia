import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: ReactNode;
  text: ReactNode;
  image: string;
  imageAlt: string;
  actions?: ReactNode;
};

export function PageHero({ eyebrow, title, text, image, imageAlt, actions }: Props) {
  return (
    <section className="relative overflow-hidden">
      <img src={image} alt={imageAlt} className="absolute inset-0 h-full w-full object-cover" width={1536} height={1024} />
      <div className="absolute inset-0 bg-hero-overlay" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-fade-bottom" />
      <div className="container-site relative py-24 md:py-32">
        <div className="max-w-2xl animate-rise space-y-6">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="text-balance font-display text-4xl font-extrabold uppercase leading-[0.98] md:text-6xl">{title}</h1>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">{text}</p>
          {actions && <div className="flex flex-wrap gap-3 pt-2">{actions}</div>}
        </div>
      </div>
    </section>
  );
}

import { Building2, Store, Wrench } from "lucide-react";

const PROJECTS = [
  { icon: Building2, title: "Para imobiliárias", items: ["Vídeos de imóveis", "Reels promocionais", "Site institucional", "Landing pages para imóveis", "Aplicativo ou sistema de consulta de imóveis, mediante projeto"] },
  { icon: Store, title: "Para lojas", items: ["Vídeos de produtos", "Criativos para anúncios", "Landing page de ofertas", "Catálogo digital", "Aplicativo de vendas, mediante projeto"] },
  { icon: Wrench, title: "Para prestadores de serviços", items: ["Vídeos institucionais", "Conteúdo para redes sociais", "Site profissional", "Página de captação de clientes", "Sistema de agendamento ou aplicativo, mediante projeto"] },
];

export function IntegratedSolutions() {
  return (
    <section className="bg-paper py-20 text-paper-foreground md:py-28">
      <div className="container-site space-y-14">
        <div className="max-w-4xl space-y-4">
          <p className="eyebrow">Soluções integradas</p>
          <h2 className="text-balance font-display text-3xl font-extrabold uppercase leading-[1.02] md:text-5xl">
            Uma empresa. Várias soluções. Um objetivo: fazer seu negócio crescer.
          </h2>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {PROJECTS.map((p) => (
            <article key={p.title} className="rounded-[1.75rem] border border-paper-border bg-paper p-8">
              <span className="grid size-12 place-items-center rounded-2xl bg-paper-foreground text-paper">
                <p.icon className="size-6" />
              </span>
              <h3 className="mt-6 font-display text-2xl font-extrabold">Projeto {p.title.toLowerCase()}</h3>
              <ul className="mt-6 divide-y divide-paper-border">
                {p.items.map((item) => (
                  <li key={item} className="flex gap-3 py-3 text-sm font-medium text-paper-muted">
                    <span className="mt-1.5 size-2 shrink-0 rounded-full bg-brand-orange" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { NAV_LINKS, WA_MESSAGES } from "@/lib/site";
import { Logo } from "./Logo";
import { WhatsAppButton } from "./WhatsAppButton";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/95 shadow-sm backdrop-blur-xl">
      <div className="container-site flex h-22 items-center justify-between gap-6 py-3">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-full px-3.5 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground bg-accent" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:block">
          <WhatsAppButton message={WA_MESSAGES.geral} size="default" className="rounded-full">
            Fale com a Click
          </WhatsAppButton>
        </div>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="glass" size="icon" className="rounded-full lg:hidden" aria-label="Abrir menu">
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-80 border-border bg-background">
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <nav className="mt-10 flex flex-col gap-1" aria-label="Menu móvel">
              <Link to="/" onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 font-display text-xl font-bold hover:bg-accent" activeOptions={{ exact: true }} activeProps={{ className: "text-primary" }}>
                Início
              </Link>
              {NAV_LINKS.map((l) => (
                <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 font-display text-xl font-bold hover:bg-accent" activeProps={{ className: "text-primary" }}>
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="mt-8 px-4">
              <WhatsAppButton message={WA_MESSAGES.geral} className="w-full">
                Fale com a Click
              </WhatsAppButton>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

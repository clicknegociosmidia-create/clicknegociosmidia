import { Link } from "@tanstack/react-router";
import { LogIn, LogOut, Menu } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useAuth } from "@/lib/auth";
import { NAV_LINKS, WA_MESSAGES } from "@/lib/site";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";
import { WhatsAppButton } from "./WhatsAppButton";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { user, loading, signOut } = useAuth();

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
        <div className="hidden items-center gap-3 lg:flex">
          <SocialLinks size="sm" email={false} />
          {!loading &&
            (user ? (
              <div className="flex items-center gap-2 border-l border-border pl-3">
                <span className="max-w-36 truncate text-xs font-semibold text-muted-foreground" title={user.email ?? undefined}>
                  {user.email}
                </span>
                <Button variant="outline" size="sm" onClick={() => void signOut()} className="rounded-full">
                  <LogOut className="h-3.5 w-3.5" />
                  Sair
                </Button>
              </div>
            ) : (
              <Button asChild variant="outline" size="sm" className="rounded-full border-border font-semibold">
                <Link to="/auth">
                  <LogIn className="h-3.5 w-3.5" />
                  Entrar
                </Link>
              </Button>
            ))}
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
            <div className="mt-8 space-y-3 px-4">
              {!loading &&
                (user ? (
                  <div className="space-y-2 rounded-xl border border-border bg-muted/50 p-3">
                    <p className="truncate text-xs font-semibold text-muted-foreground">{user.email}</p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={() => {
                        setOpen(false);
                        void signOut();
                      }}
                    >
                      <LogOut className="h-4 w-4" />
                      Sair da conta
                    </Button>
                  </div>
                ) : (
                  <Button asChild variant="outline" size="lg" className="w-full">
                    <Link to="/auth" onClick={() => setOpen(false)}>
                      <LogIn className="h-4 w-4" />
                      Entrar
                    </Link>
                  </Button>
                ))}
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

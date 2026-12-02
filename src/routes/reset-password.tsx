import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Loader2, Lock } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Logo } from "@/components/site/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { translateAuthError } from "@/lib/auth";
import { canonicalLink, shareMeta } from "@/lib/seo";

export const Route = createFileRoute("/reset-password")({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { title: "Redefinir senha | Click Negócios Mídia" },
      { name: "description", content: "Defina uma nova senha para sua conta na Click Negócios Mídia." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Redefinir senha | Click Negócios Mídia" },
      { property: "og:description", content: "Defina uma nova senha para sua conta na Click Negócios Mídia." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...shareMeta("/reset-password"),
    ],
    links: canonicalLink("/reset-password"),
  }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const [validRecovery, setValidRecovery] = useState(false);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const hasRecoveryHash = window.location.hash.includes("type=recovery");
    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setValidRecovery(hasRecoveryHash || Boolean(data.session));
      setReady(true);
    });
    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    if (password.length < 6) {
      setError("A nova senha precisa ter pelo menos 6 caracteres.");
      return;
    }
    if (password !== confirm) {
      setError("As senhas não coincidem.");
      return;
    }

    setSubmitting(true);
    const { error: updateError } = await supabase.auth.updateUser({ password });
    setSubmitting(false);
    if (updateError) {
      setError(translateAuthError(updateError.message));
      return;
    }
    toast.success("Senha atualizada com sucesso!");
    await navigate({ to: "/", replace: true });
  }

  return (
    <section className="py-14 sm:py-20">
      <div className="container-site flex justify-center">
        <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <div className="flex flex-col items-center text-center">
            <Logo />
            <h1 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-foreground">
              Redefinir senha
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Escolha uma nova senha para voltar a acessar sua conta.
            </p>
          </div>

          {!ready ? (
            <div className="mt-8 flex justify-center py-6">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
            </div>
          ) : !validRecovery ? (
            <div className="mt-6 space-y-4 text-center">
              <p className="rounded-xl border border-destructive/30 bg-destructive/10 p-3.5 text-sm text-destructive">
                Este link de recuperação é inválido ou expirou. Solicite um novo link na tela de login.
              </p>
              <Button asChild variant="hero" size="lg" className="w-full">
                <Link to="/auth">Voltar para o login</Link>
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              {error && (
                <div role="alert" className="rounded-xl border border-destructive/30 bg-destructive/10 p-3.5 text-sm font-medium text-destructive">
                  {error}
                </div>
              )}
              <div className="space-y-1.5">
                <Label htmlFor="new-password">Nova senha</Label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="new-password"
                    type="password"
                    autoComplete="new-password"
                    placeholder="Mínimo de 6 caracteres"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={submitting}
                    className="pl-9"
                    required
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="confirm-password">Confirmar nova senha</Label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="confirm-password"
                    type="password"
                    autoComplete="new-password"
                    placeholder="Repita a nova senha"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    disabled={submitting}
                    className="pl-9"
                    required
                  />
                </div>
              </div>
              <Button type="submit" variant="hero" size="lg" className="w-full" disabled={submitting}>
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                Salvar nova senha
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
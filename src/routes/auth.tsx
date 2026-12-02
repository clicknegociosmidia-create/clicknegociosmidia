import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2, Loader2, Lock, Mail } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Logo } from "@/components/site/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { lovable } from "@/integrations/lovable";
import { supabase } from "@/integrations/supabase/client";
import { sanitizeRedirect, translateAuthError, useAuth } from "@/lib/auth";
import { canonicalLink, shareMeta } from "@/lib/seo";

type AuthMode = "login" | "signup" | "forgot";
type AuthSearch = { redirect?: string };

export const Route = createFileRoute("/auth")({
  staticData: { sitemap: false },
  validateSearch: (search: Record<string, unknown>): AuthSearch =>
    typeof search["redirect"] === "string" ? { redirect: sanitizeRedirect(search["redirect"]) } : {},
  head: () => ({
    meta: [
      { title: "Entrar | Click Negócios Mídia" },
      { name: "description", content: "Acesse sua conta ou crie um cadastro na Click Negócios Mídia." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Entrar | Click Negócios Mídia" },
      { property: "og:description", content: "Acesse sua conta ou crie um cadastro na Click Negócios Mídia." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...shareMeta("/auth"),
    ],
    links: canonicalLink("/auth"),
  }),
  component: AuthPage,
});

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

function AuthPage() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const search = Route.useSearch();
  const target = sanitizeRedirect(search.redirect);

  const [mode, setMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [oauthLoading, setOauthLoading] = useState<"google" | "lovable" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && user) {
      navigate({ to: target, replace: true });
    }
  }, [loading, navigate, target, user]);

  const switchMode = (next: AuthMode) => {
    setMode(next);
    setError(null);
    setNotice(null);
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setNotice(null);

    const cleanEmail = email.trim();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError("Informe um endereço de e-mail válido.");
      return;
    }

    if (mode === "forgot") {
      setSubmitting(true);
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      setSubmitting(false);
      if (resetError) {
        setError(translateAuthError(resetError.message));
        return;
      }
      setNotice("Se existir uma conta com este e-mail, enviamos um link para redefinir sua senha.");
      toast.success("Link de recuperação enviado!");
      return;
    }

    if (!password) {
      setError("Informe sua senha.");
      return;
    }
    if (mode === "signup" && password.length < 6) {
      setError("A senha precisa ter pelo menos 6 caracteres.");
      return;
    }

    setSubmitting(true);
    if (mode === "login") {
      const { error: signInError } = await supabase.auth.signInWithPassword({ email: cleanEmail, password });
      setSubmitting(false);
      if (signInError) {
        setError(translateAuthError(signInError.message));
        return;
      }
      toast.success("Bem-vindo de volta!");
      await navigate({ to: target, replace: true });
      return;
    }

    const { data, error: signUpError } = await supabase.auth.signUp({
      email: cleanEmail,
      password,
      options: { emailRedirectTo: window.location.origin },
    });
    setSubmitting(false);
    if (signUpError) {
      setError(translateAuthError(signUpError.message));
      return;
    }
    if (!data.session) {
      setNotice("Conta criada! Verifique sua caixa de entrada e clique no link de confirmação para entrar.");
      toast.success("Verifique seu e-mail para confirmar a conta.");
      return;
    }
    toast.success("Conta criada com sucesso!");
    await navigate({ to: target, replace: true });
  }

  async function handleSocial(provider: "google" | "lovable") {
    setError(null);
    setNotice(null);
    setOauthLoading(provider);
    const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: window.location.origin });
    if (result?.error) {
      setOauthLoading(null);
      const message = translateAuthError(result.error.message);
      setError(message);
      toast.error(message);
      return;
    }
    if (!result?.redirected) {
      setOauthLoading(null);
      toast.success("Login realizado com sucesso!");
      await navigate({ to: target, replace: true });
    }
  }

  const busy = submitting || oauthLoading !== null;

  return (
    <section className="relative overflow-hidden py-14 sm:py-20">
      <div className="container-site flex justify-center">
        <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <div className="flex flex-col items-center text-center">
            <Logo />
            <h1 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              {mode === "login" && "Acesse sua conta"}
              {mode === "signup" && "Crie sua conta"}
              {mode === "forgot" && "Recuperar senha"}
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              {mode === "login" && "Entre com seu e-mail e senha ou continue com sua conta."}
              {mode === "signup" && "Cadastre-se para acessar os recursos da Click Negócios Mídia."}
              {mode === "forgot" && "Informe seu e-mail para receber o link de redefinição."}
            </p>
          </div>

          {mode !== "forgot" && (
            <div className="mt-6 grid grid-cols-2 rounded-xl bg-muted p-1" role="tablist" aria-label="Modo de acesso">
              <button
                type="button"
                role="tab"
                aria-selected={mode === "login"}
                onClick={() => switchMode("login")}
                className={`rounded-lg py-2 text-sm font-semibold transition-colors ${mode === "login" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
              >
                Entrar
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === "signup"}
                onClick={() => switchMode("signup")}
                className={`rounded-lg py-2 text-sm font-semibold transition-colors ${mode === "signup" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
              >
                Criar conta
              </button>
            </div>
          )}

          {notice && (
            <div role="status" className="mt-5 flex items-start gap-2.5 rounded-xl border border-primary/30 bg-primary/10 p-3.5 text-sm text-foreground">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>{notice}</span>
            </div>
          )}

          {error && (
            <div role="alert" className="mt-5 rounded-xl border border-destructive/30 bg-destructive/10 p-3.5 text-sm font-medium text-destructive">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            <div className="space-y-1.5">
              <Label htmlFor="auth-email">E-mail</Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="auth-email"
                  type="email"
                  autoComplete="email"
                  placeholder="voce@empresa.com.br"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={busy}
                  className="pl-9"
                  required
                />
              </div>
            </div>

            {mode !== "forgot" && (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Label htmlFor="auth-password">Senha</Label>
                  {mode === "login" && (
                    <button
                      type="button"
                      onClick={() => switchMode("forgot")}
                      className="text-xs font-semibold text-primary hover:underline"
                    >
                      Esqueci minha senha
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="auth-password"
                    type="password"
                    autoComplete={mode === "login" ? "current-password" : "new-password"}
                    placeholder={mode === "signup" ? "Mínimo de 6 caracteres" : "Digite sua senha"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={busy}
                    className="pl-9"
                    required
                  />
                </div>
              </div>
            )}

            <Button type="submit" variant="hero" size="lg" className="w-full" disabled={busy}>
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              {mode === "login" && "Entrar"}
              {mode === "signup" && "Criar conta"}
              {mode === "forgot" && "Enviar link de recuperação"}
            </Button>
          </form>

          {mode === "forgot" ? (
            <div className="mt-5 text-center">
              <Button type="button" variant="ghost" size="sm" onClick={() => switchMode("login")}>
                <ArrowLeft className="h-4 w-4" />
                Voltar para o login
              </Button>
            </div>
          ) : (
            <>
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-3 font-medium text-muted-foreground">ou continue com</span>
                </div>
              </div>

              <div className="grid gap-2.5">
                <Button type="button" variant="outline" size="lg" className="w-full" disabled={busy} onClick={() => handleSocial("google")}>
                  {oauthLoading === "google" ? <Loader2 className="h-4 w-4 animate-spin" /> : <GoogleIcon />}
                  Continuar com Google
                </Button>
                <Button type="button" variant="outline" size="lg" className="w-full" disabled={busy} onClick={() => handleSocial("lovable")}>
                  {oauthLoading === "lovable" && <Loader2 className="h-4 w-4 animate-spin" />}
                  Continuar com Lovable
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
import { describe, expect, it } from "vitest";
import { sanitizeRedirect, translateAuthError } from "./auth";

describe("sanitizeRedirect", () => {
  it("permite caminhos internos válidos", () => {
    expect(sanitizeRedirect("/contato")).toBe("/contato");
    expect(sanitizeRedirect("/portfolio?tab=videos")).toBe("/portfolio?tab=videos");
  });

  it("bloqueia redirecionamentos externos ou inválidos", () => {
    expect(sanitizeRedirect("https://evil.com")).toBe("/");
    expect(sanitizeRedirect("//evil.com/phish")).toBe("/");
    expect(sanitizeRedirect("/\\evil.com")).toBe("/");
    expect(sanitizeRedirect(undefined)).toBe("/");
  });
});

describe("translateAuthError", () => {
  it("traduz erros comuns de autenticação para português", () => {
    expect(translateAuthError("Invalid login credentials")).toBe("E-mail ou senha incorretos.");
    expect(translateAuthError("Email not confirmed")).toBe("Confirme seu e-mail antes de entrar.");
    expect(translateAuthError("User already registered")).toBe("Este e-mail já está cadastrado.");
  });
});
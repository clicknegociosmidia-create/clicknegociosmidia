<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- WhatsApp contact controls share `WhatsAppIcon` so the floating link and CTAs use the recognizable service symbol rather than a generic chat icon.
- Site content/config (WhatsApp number, services, nav) lives in `src/lib/site.ts`; portfolio entries in `src/lib/portfolio.ts` — edit data there, not in components, so every page stays consistent.
- Briefing forms are config-driven via `BriefingForm`, persist submissions to `public.contact_submissions` via `submitBriefing` in `src/lib/submissions.functions.ts`, and open WhatsApp with a message built in `src/lib/briefing.ts`.
- Public contact submissions require a server-issued one-use challenge and atomic database admission limits; keep RPC execution service-role-only to prevent bypass and never open WhatsApp for a security rejection.
- Every client dependency imported by the app is listed in `optimizeDeps.include` in `vite.config.ts`; a mid-session re-optimization leaves the preview with duplicate React and blanks the screen.
- Theme is light by default; dark sections opt in with the `surface-dark` class in `src/styles.css`, which re-scopes the semantic tokens — never hardcode dark colors per component.
- Social link-preview tags (og:url, og:image, twitter:image) come from `shareMeta(path)` in `src/lib/seo.ts`, spread into each leaf route head(); never on `__root` — so every page shares one consistent logo preview.
- Site media (logo, portfolio videos/covers, share image) lives in `public/media/` and is referenced through `MEDIA` in `src/lib/media.ts` — never Lovable CDN pointers, which don't load when the site is hosted outside Lovable (e.g. Vercel).
- Social profile bubbles in the header and the footer both render through `SocialLinks` in `src/components/site/SocialLinks.tsx`, fed by `SOCIAL_PROFILES` in `src/lib/site.ts` — never re-declare the icon map inside a component.
- Auth state lives in a single root `AuthProvider` (`src/lib/auth.tsx`) with one filtered `onAuthStateChange` listener and 4-step sign-out teardown; never add competing auth listeners in pages or components.

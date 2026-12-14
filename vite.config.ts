// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, cloudflare (build-only),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... } }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Statický build pro Netlify (dist/client) — bez Cloudflare Workeru.
// Všechny stránky se předrenderují do HTML (SEO, meta tagy, hreflang).
export default defineConfig({
  cloudflare: false,
  tanstackStart: {
    // Skrytá stránka není odkázaná odnikud, crawler by ji nenašel — předrenderuje se explicitně.
    pages: [{ path: "/coloplast-sympozium-2027" }],
    prerender: {
      enabled: true,
      crawlLinks: true,
      autoSubfolderIndex: true,
      // Statické soubory z public/ (PDF) se nesmí předrenderovat — crawler by je přepsal
      // jako text a poškodil (PDF se pak otevře prázdné).
      filter: ({ path }: { path: string }) =>
        !path.startsWith("/dokumenty/") && !path.startsWith("/files/"),
    },
  },
});

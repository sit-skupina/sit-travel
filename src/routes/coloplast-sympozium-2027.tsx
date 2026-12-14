import { createFileRoute } from "@tanstack/react-router";
import { SymposiumPage } from "@/components/SymposiumPage";
import { symposium } from "@/content/coloplast-sympozium";

// Skrytá stránka: žádný odkaz z webu, mimo sitemap.xml, noindex + nofollow.
// V robots.txt se NESMÍ blokovat, jinak by vyhledávač noindex nepřečetl.
export const Route = createFileRoute("/coloplast-sympozium-2027")({
  component: SymposiumPage,
  head: () => ({
    meta: [
      { title: symposium.title },
      { name: "description", content: symposium.description },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
});

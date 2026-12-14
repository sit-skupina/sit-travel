import type { SymIconName } from "@/components/SymposiumIcons";

// Program Coloplast sympozia 2027 — skrytá stránka /coloplast-sympozium-2027 (QR kód v e-mailech a tiskovinách).
// Při změně programu stačí upravit tento soubor (a podle potřeby vyměnit PDF), URL i QR kód zůstanou stejné.

export const SYMPOSIUM_PATH = "/coloplast-sympozium-2027";
export const SYMPOSIUM_PDF = "/files/coloplast-sympozium-2027-program.pdf";
export const SYMPOSIUM_PDF_FILENAME = "Coloplast sympozium 2027 - program.pdf";

export type ProgramItem = {
  time: string;
  icon: SymIconName;
  /** Zvýrazněný bod (novinka produktu). */
  highlight?: boolean;
  title: string;
  /** Doplňující řádek pod názvem (v závorce). */
  subtitle?: string;
  /** Řečníci / vedoucí, každý řádek zvlášť. */
  people?: string[];
  /** Přestávka nebo organizační bod — vizuálně potlačený. */
  quiet?: boolean;
};

export type ProgramBlock = {
  icon: SymIconName;
  label: string;
  title: string;
  tag: string;
  items: ProgramItem[];
};

export const symposium = {
  title: "Program | Coloplast sympozium 2027",
  description: "Program Coloplast sympozia 2027 — 14. 1. 2027, hotel Diplomat, Praha 6.",
  h1: "Coloplast sympozium 2027",
  eyebrow: "Program",
  info: [
    { icon: "calendar", label: "Datum:", value: "14. 1. 2027" },
    { icon: "pin", label: "Místo:", value: "hotel Diplomat, Praha 6" },
    { icon: "theme", label: "Téma:", value: "Jedna nová barva. Milion nových možností." },
  ] satisfies { icon: SymIconName; label: string; value: string }[],
  download: "Stáhnout program v PDF",
  blocks: [
    {
      icon: "choice",
      label: "Blok 1",
      title: "Možnost volby",
      tag: "Přednášky",
      items: [
        {
          time: "13:00–13:10",
          icon: "intro",
          title: "Úvod, přivítání, představení",
          people: ["Karla Sládková, Coloplast Czech s.r.o."],
        },
        {
          time: "13:10–13:40",
          icon: "talk",
          title: "Cítit se znovu sám sebou",
          subtitle: "(Co se děje v naší hlavě, když se změní naše tělo)",
          people: [
            "Martin Košťál, fitness trenér, mentální kouč a průvodce TV programu Extrémní proměny",
          ],
        },
        {
          time: "13:40–14:00",
          icon: "product",
          highlight: true,
          title: "SenSura Mio Black – nové černé sáčky SenSura Mio",
          people: ["Karla Sládková, Coloplast Czech s.r.o."],
        },
        {
          time: "14:00–14:30",
          icon: "interview",
          title: "Mít možnost volby, cítit se znovu sám sebou",
          subtitle: "(rozhovor se třemi uživateli stomických sáčků)",
          people: ["Jan Hanykýř, Kristýna Ruttkayová, Ondřej Baleka"],
        },
        { time: "14:30–15:00", icon: "break", title: "Přestávka", quiet: true },
      ],
    },
    {
      icon: "convex",
      label: "Blok 2",
      title: "Vše o konvexu",
      tag: "Workshopy",
      items: [
        {
          time: "15:00–15:10",
          icon: "groups",
          title: "Organizace workshopů – 4 skupiny po cca 30–35 lidech",
          people: ["Karla Sládková, Coloplast Czech s.r.o."],
        },
        {
          time: "15:10–15:40",
          icon: "convex",
          title: "Vše o konvexu – 2 skupiny",
          people: ["Karla Sládková, Martin Syrovátko (Coloplast Czech s.r.o.)"],
        },
        { time: "15:40–15:50", icon: "rotate", title: "Rotace skupin", quiet: true },
        {
          time: "15:50–16:20",
          icon: "cases",
          title: "Případové studie – 2 skupiny",
          people: [
            "Kamil Valšík (Coloplast Czech s.r.o.) – Kateřina Drlíková (FN MH)",
            "Marcela Fajtová (Coloplast Czech s.r.o.) – Monika Antonová (FN Brno)",
          ],
        },
        {
          time: "16:20–16:30",
          icon: "close",
          title: "Závěr, hodnocení",
          people: ["Petr Szotkowski, Coloplast Czech s.r.o."],
        },
      ],
    },
  ] satisfies ProgramBlock[],
};

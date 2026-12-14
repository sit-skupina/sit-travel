import type { ReactNode } from "react";

/**
 * Vlastní sada ikon pro stránku programu sympozia. Jednotný styl: mřížka 24×24,
 * linka 1,7 px, kulaté konce, jeden výplňový akcent na ikonu (barva se dědí z `currentColor`).
 */
export type SymIconName =
  | "calendar"
  | "pin"
  | "theme"
  | "intro"
  | "talk"
  | "product"
  | "interview"
  | "break"
  | "groups"
  | "convex"
  | "rotate"
  | "cases"
  | "close"
  | "choice"
  | "download"
  | "pdf";

const SHAPES: Record<SymIconName, ReactNode> = {
  // Kalendář s vyznačeným dnem
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="3.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
      <circle cx="12" cy="15" r="1.6" fill="currentColor" stroke="none" />
    </>
  ),
  // Špendlík na mapě
  pin: (
    <>
      <path d="M12 21s-6.5-5.6-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z" />
      <circle cx="12" cy="10.5" r="2.3" fill="currentColor" stroke="none" />
    </>
  ),
  // Kapka barvy s jiskrou — „jedna nová barva“
  theme: (
    <>
      <path d="M11.5 5c2.8 3.5 5 6 5 9a5 5 0 0 1-10 0c0-3 2.2-5.5 5-9z" />
      <path d="M9.4 14.6a2.5 2.5 0 0 0 2 2.3" />
      <path d="M19 2.8v3.4M17.3 4.5h3.4" />
    </>
  ),
  // Bublina s úsměvem — přivítání
  intro: (
    <>
      <path d="M5 4.5h14A2.5 2.5 0 0 1 21.5 7v7.5a2.5 2.5 0 0 1-2.5 2.5h-6.2L8 20.8V17H5a2.5 2.5 0 0 1-2.5-2.5V7A2.5 2.5 0 0 1 5 4.5z" />
      <path d="M8.5 10.6c.9 1.5 2 2.2 3.5 2.2s2.6-.7 3.5-2.2" />
    </>
  ),
  // Postava utvořená ze srdce — cítit se znovu sám sebou
  talk: (
    <>
      <circle cx="12" cy="5.8" r="2.8" />
      <path
        d="M12 21s-6.2-3.7-6.2-8a3.3 3.3 0 0 1 6.2-1.6A3.3 3.3 0 0 1 18.2 13c0 4.3-6.2 8-6.2 8z"
        fill="currentColor"
        fillOpacity=".16"
      />
    </>
  ),
  // Stomický sáček: plocha s otvorem a černý sáček (Mio Black)
  product: (
    <>
      <circle cx="12" cy="5.6" r="2.9" />
      <circle cx="12" cy="5.6" r="0.9" fill="currentColor" stroke="none" />
      <path
        d="M8.4 8.6C6.7 9.9 6 11.6 6 13.6V17a4 4 0 0 0 4 4h4a4 4 0 0 0 4-4v-3.4c0-2-.7-3.7-2.4-5z"
        fill="currentColor"
      />
    </>
  ),
  // Tři lidé — rozhovor se třemi uživateli
  interview: (
    <>
      <circle cx="12" cy="7.6" r="2.7" />
      <path d="M7.2 19.5c.4-3.2 2.3-5 4.8-5s4.4 1.8 4.8 5" />
      <circle cx="4.9" cy="10" r="2" />
      <path d="M2.2 17.6c.3-2.1 1.3-3.4 2.7-3.4" />
      <circle cx="19.1" cy="10" r="2" />
      <path d="M21.8 17.6c-.3-2.1-1.3-3.4-2.7-3.4" />
    </>
  ),
  // Káva — přestávka
  break: (
    <>
      <path d="M4.5 9.5h11.8v4.2a5.3 5.3 0 0 1-5.3 5.3h-1.2a5.3 5.3 0 0 1-5.3-5.3z" />
      <path d="M16.3 11h1.1a2.6 2.6 0 0 1 0 5.2h-1.8" />
      <path d="M8.2 3.3c-.9 1.1.9 1.9 0 3M12.6 3.3c-.9 1.1.9 1.9 0 3" />
    </>
  ),
  // Čtyři skupiny, jedna zvýrazněná
  groups: (
    <>
      <rect x="3.5" y="3.5" width="7.5" height="7.5" rx="2.2" />
      <rect
        x="13"
        y="3.5"
        width="7.5"
        height="7.5"
        rx="2.2"
        fill="currentColor"
        fillOpacity=".18"
      />
      <rect x="3.5" y="13" width="7.5" height="7.5" rx="2.2" />
      <rect x="13" y="13" width="7.5" height="7.5" rx="2.2" />
    </>
  ),
  // Konvexní podložka shora: plocha, konvexní kroužek, otvor pro stomii
  convex: (
    <>
      <circle cx="12" cy="12" r="8.8" />
      <circle cx="12" cy="12" r="5.3" fill="currentColor" fillOpacity=".16" />
      <circle cx="12" cy="12" r="1.9" fill="currentColor" stroke="none" />
      <path d="M12 1.6v2M12 20.4v2M1.6 12h2M20.4 12h2" />
    </>
  ),
  // Rotace skupin
  rotate: (
    <>
      <path d="M19.8 10.5A8 8 0 0 0 5.6 7.2L4 9" />
      <path d="M4 4.5V9h4.5" />
      <path d="M4.2 13.5a8 8 0 0 0 14.2 3.3L20 15" />
      <path d="M20 19.5V15h-4.5" />
    </>
  ),
  // Případová studie: složka se záznamem tepu
  cases: (
    <>
      <rect x="4.5" y="4.5" width="15" height="16.5" rx="2.5" />
      <rect x="9" y="2.8" width="6" height="3.6" rx="1.2" fill="currentColor" fillOpacity=".18" />
      <path d="M7.7 14.2h2.1l1.5-3.4 2.3 6.2 1.4-2.8h1.3" />
    </>
  ),
  // Hvězda — závěr a hodnocení
  close: (
    <path
      d="M12 3.4l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z"
      fill="currentColor"
      fillOpacity=".16"
    />
  ),
  // Rozcestí — možnost volby
  choice: (
    <>
      <path d="M12 21v-8M12 13c0-3.4-5-3.4-5-7M12 13c0-3.4 5-3.4 5-7M12 13V5" />
      <circle cx="7" cy="4.8" r="1.7" fill="currentColor" stroke="none" />
      <circle cx="12" cy="3.8" r="1.7" fill="currentColor" stroke="none" />
      <circle cx="17" cy="4.8" r="1.7" fill="currentColor" stroke="none" />
    </>
  ),
  download: (
    <>
      <path d="M12 4v11M7.5 10.8l4.5 4.5 4.5-4.5" />
      <path d="M4.5 16.5v1.8a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-1.8" />
    </>
  ),
  pdf: (
    <>
      <path d="M7 3h7.2l4.8 4.8v11.7a1.5 1.5 0 0 1-1.5 1.5h-10.5A1.5 1.5 0 0 1 5.5 19.5v-15A1.5 1.5 0 0 1 7 3z" />
      <path d="M14 3v4.8h5M8.7 13.2h6.6M8.7 16.7h4.3" />
    </>
  ),
};

export function SymIcon({ name, className }: { name: SymIconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {SHAPES[name]}
    </svg>
  );
}

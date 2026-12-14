// Jednorázový skript: QR kód pro skrytou stránku programu Coloplast sympozia.
// Spuštění: node scripts/generate-qr.js
// Výstup jde do qr/ (mimo public/, na web se nedostane).
//
// QR vede na HTML stránku, NE přímo na PDF — program se tak dá později upravit bez přetisku kódu.
import { mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import QRCode from "qrcode";

const URL_TARGET = "https://sittravel.cz/coloplast-sympozium-2027";
const OUT_DIR = join(dirname(fileURLToPath(import.meta.url)), "..", "qr");
const BASENAME = "coloplast-sympozium-2027";

const options = {
  errorCorrectionLevel: "H",
  margin: 4,
  color: { dark: "#000000", light: "#FFFFFF" },
};

await mkdir(OUT_DIR, { recursive: true });

// PNG 1000×1000 px pro e-mail
await QRCode.toFile(join(OUT_DIR, `${BASENAME}.png`), URL_TARGET, {
  ...options,
  type: "png",
  width: 1000,
});

// SVG (vektor) pro tisk
await QRCode.toFile(join(OUT_DIR, `${BASENAME}.svg`), URL_TARGET, { ...options, type: "svg" });

console.log(`QR kód pro ${URL_TARGET} uložen do ${OUT_DIR}`);

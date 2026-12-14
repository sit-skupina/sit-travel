import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SymIcon } from "@/components/SymposiumIcons";
import {
  SYMPOSIUM_PDF,
  SYMPOSIUM_PDF_FILENAME,
  symposium as s,
} from "@/content/coloplast-sympozium";

/** Dekor v hero: mřížka teček, jedna v nové barvě — „jedna nová barva, milion možností“. */
function DotGrid() {
  const dots = [];
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 5; col++) {
      const accent = row === 2 && col === 3;
      dots.push(
        <circle
          key={`${row}-${col}`}
          cx={8 + col * 16}
          cy={8 + row * 16}
          r={accent ? 6 : 3}
          fill={accent ? "#E8742E" : "#fff"}
          fillOpacity={accent ? 1 : 0.22}
        />,
      );
    }
  }
  return (
    <svg className="sym-dots" viewBox="0 0 80 80" aria-hidden="true" focusable="false">
      {dots}
    </svg>
  );
}

/**
 * Skrytá stránka s programem sympozia (QR kód). Běžná navigace a patička webu, ale
 * žádný odkaz na tuto stránku z webu nevede.
 */
export function SymposiumPage() {
  return (
    <div className="sym">
      <Navbar subpage />
      <section className="sym-hero">
        <DotGrid />
        <div className="sym-inner">
          <span className="sym-eyebrow">{s.eyebrow}</span>
          <h1 className="sym-h1 font-serif">{s.h1}</h1>

          <dl className="sym-info">
            {s.info.map((row) => (
              <div key={row.label} className="sym-info-row">
                <span className="sym-info-icon">
                  <SymIcon name={row.icon} />
                </span>
                <div>
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <main className="sym-inner sym-main">
        {s.blocks.map((block) => (
          <section key={block.label} className="sym-block">
            <div className="sym-block-head">
              <span className="sym-block-icon">
                <SymIcon name={block.icon} />
              </span>
              <div>
                <p className="sym-block-label">
                  {block.label}
                  <span className="sym-block-tag">{block.tag}</span>
                </p>
                <h2 className="sym-block-title">{block.title}</h2>
              </div>
            </div>

            <ol className="sym-list">
              {block.items.map((item) => (
                <li
                  key={item.time}
                  className={[
                    "sym-item",
                    item.quiet ? "sym-item--quiet" : "",
                    item.highlight ? "sym-item--highlight" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  <span className="sym-node">
                    <SymIcon name={item.icon} />
                  </span>
                  <div className="sym-card">
                    <p className="sym-time">{item.time}</p>
                    <h3 className="sym-title">{item.title}</h3>
                    {item.subtitle && <p className="sym-subtitle">{item.subtitle}</p>}
                    {item.people?.map((person) => (
                      <p key={person} className="sym-people">
                        {person}
                      </p>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ))}

        <div className="sym-download">
          <span className="sym-download-icon">
            <SymIcon name="pdf" />
          </span>
          <Button variant="primary" size="cta" className="sym-download-btn" asChild>
            <a href={SYMPOSIUM_PDF} download={SYMPOSIUM_PDF_FILENAME}>
              <SymIcon name="download" />
              {s.download}
            </a>
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
}

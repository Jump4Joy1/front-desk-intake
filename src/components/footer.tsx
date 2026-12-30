// Von der Engine geschrieben (Builddu, Phase D3). Nicht von Hand ändern: ein neuer Build schreibt die Datei neu.
// Der Fuß der Website: nur Angaben, die der Kunde gemacht hat. Was fehlt, steht hier nicht — nie ein Platzhalter.
import Link from 'next/link';

const NAME = "Back Forty Apps";
const NAV: readonly { href: string; label: string }[] = [{"href":"/","label":"Home"},{"href":"/pricing","label":"Pricing"},{"href":"/book-a-call","label":"Book a Call"}];
const KONTAKT: readonly { label: string; href?: string; prop: string; icon: string }[] = [{"label":"Longview, Texas","prop":"address","icon":"pin"},{"label":"info@backfortyapps.com","href":"mailto:info@backfortyapps.com","prop":"email","icon":"mail"}];
const ZEITEN: readonly { days: string; time: string }[] = [];

const GLYPHS: Record<string, string> = {"pin":"M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6z","phone":"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.9 2.1z","mail":"M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm-1 1 9 7 9-7"};

function Glyph({ name }: { name: string }) {
  return (
    <svg aria-hidden="true" className="footer-icon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} viewBox="0 0 24 24">
      <path d={GLYPHS[name]} />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <>
    <footer className="section site-footer tone-tint look-footer-statement" itemScope itemType="https://schema.org/LocalBusiness">
      <link href="/" itemProp="url" />
      <div className="wrap footer-grid">
        {NAME ? <p className="footer-name" itemProp="name">{NAME}</p> : null}
        <nav aria-label="Footer navigation" className="footer-col">
          <p className="eyebrow">Pages</p>
          <ul>
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="footer-link">{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        {KONTAKT.length ? (
          <div className="footer-col">
            <p className="eyebrow">Contact</p>
            <ul>
              {KONTAKT.map((k) => (
                <li key={k.label}>{k.href ? <a href={k.href} className="footer-link"><Glyph name={k.icon} /><span itemProp={k.prop}>{k.label}</span></a> : <span className="footer-row"><Glyph name={k.icon} /><span itemProp={k.prop}>{k.label}</span></span>}</li>
              ))}
            </ul>
          </div>
        ) : null}
        {ZEITEN.length ? (
          <div className="footer-col">
            <p className="eyebrow">Opening hours</p>
            <dl className="footer-hours">
              {ZEITEN.map((z) => (
                <div key={z.days} className="footer-hour">
                  <dt>{z.days}</dt>
                  <dd>{z.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        ) : null}
        <p className="footer-legal">© {new Date().getFullYear()}{NAME ? ` ${NAME}` : ""}</p>
      </div>
    </footer>
      <div className="site-actionbar" role="region" aria-label="Quick contact">
        <Link href="#watch-a-missed-call-get-caught" className="btn">{"See it work"}</Link>
      </div>
    </>
  );
}

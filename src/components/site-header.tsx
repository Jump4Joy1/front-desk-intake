// Von der Engine geschrieben (Builddu, Phase D4). Nicht von Hand ändern: ein neuer Build schreibt die Datei neu.
// Der Kopf der Website: feste Höhe an jeder Breite (--header-h), Menü ohne JavaScript, Ankersprung mit derselben Höhe.
import Link from 'next/link';
import type { ReactNode } from 'react';

import { SiteMenuCloser } from '@/components/site-header-client';

const BRAND = "Back Forty Apps";
const NAV: readonly { href: string; label: string }[] = [{"href":"/","label":"Home"},{"href":"/pricing","label":"Pricing"},{"href":"/book-a-call","label":"Book a Call"}];
const CTA: { href: string; label: string } | null = null;

/** Interne Adressen gehen über Link, eine Telefonnummer nicht. */
function Go({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  if (href.startsWith('tel:')) return <a href={href} className={className}>{children}</a>;
  return <Link href={href} className={className}>{children}</Link>;
}

export function SiteHeader() {
  return (
    <header className="site-header look-ruled">
      <div className="wrap sh-bar">
        <Link href="/" className="sh-brand" title={BRAND}>
          <span className="sh-brand-text">{BRAND}</span>
        </Link>
        <nav className="site-nav sh-nav" aria-label="Main navigation">
          {NAV.map((n) => (
            <Go key={n.href} href={n.href} className="sh-link">
              {n.label}
            </Go>
          ))}
        </nav>
        {CTA ? (
          <Go href={CTA.href} className="btn btn-ghost sh-cta">
            {CTA.label}
          </Go>
        ) : null}
        <details className="sh-menu">
          <summary className="sh-toggle" aria-label="Menu">
            <span className="sh-burger" aria-hidden="true" />
            <span className="sh-toggle-text">Menu</span>
          </summary>
          <div className="sh-panel">
            <nav className="site-nav sh-panel-nav" aria-label="Main navigation">
              {NAV.map((n) => (
                <Go key={n.href} href={n.href} className="sh-panel-link">
                  {n.label}
                </Go>
              ))}
            </nav>
            {CTA ? (
              <Go href={CTA.href} className="btn sh-panel-cta">
                {CTA.label}
              </Go>
            ) : null}
          </div>
          <SiteMenuCloser />
        </details>
      </div>
    </header>
  );
}

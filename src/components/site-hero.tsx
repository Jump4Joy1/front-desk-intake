// Von der Engine geschrieben (Builddu, Phase D3). Nicht von Hand ändern: ein neuer Build schreibt die Datei neu.
// Der erste Bildschirm: editorial. Begründung des Plans: No photos suit this business; a large left-aligned headline carries the promise and matches the editorial brand style the customer asked for.
import Link from 'next/link';

export function SiteHero() {
  return (
    <section className="hero section site-hero hero-editorial hero-with-facts look-hero-offset look-facts look-backdrop look-backdrop-rings">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <div className="hero-title-box hero-cpl-20">
            <h1 className="t-display hero-title"><span className="hero-keep">{"The calls"}</span>{" "}{"that"}{" "}{"come"}{" "}{"in"}{" "}{"after"}{" "}{"hours"}{" "}{"are"}{" "}{"already"}{" "}{"yours."}{" "}<span className="t-accent">{"Stop"}</span>{" "}<span className="hero-keep"><span className="t-accent">{"losing them."}</span></span></h1>
          </div>
          <div className="hero-aside">
            <p className="t-lead hero-lead">{"Back Forty Front Desk answers your website chat, your phone, and your calendar while you are out working. Built and kept up by a man who spent 24 years in construction and answers to his customers himself."}</p>
            <div className="hero-actions">
              <Link href="#watch-a-missed-call-get-caught" className="btn">{"See it work"}</Link>
              <Link href="/pricing" className="btn btn-ghost">{"See pricing"}</Link>
            </div>
          </div>
        </div>
        <ul className="hero-facts">
          <li><span className="hero-fact"><svg aria-hidden="true" className="hero-fact-icon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} viewBox="0 0 24 24"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" /></svg>{"Longview, Texas"}</span></li>
        </ul>
      </div>
    </section>
  );
}

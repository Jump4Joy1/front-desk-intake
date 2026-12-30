import type { Metadata } from 'next';
import Link from 'next/link';
import { Icon } from '@/components/illustrations';

export const metadata: Metadata = {
  title: 'Book a Call',
  description:
    'The Blueprint Call is booked after payment. See how it works, what the 60 minute call covers, and which path fits your business.',
};

const steps = [
  {
    icon: 'doc' as const,
    title: 'Pay for the Blueprint Call',
    text: 'You pay first, on the pricing page. That holds the work and keeps the call about your business, not a sales pitch.',
  },
  {
    icon: 'calendar' as const,
    title: 'Pick a time that suits you',
    text: 'After payment, open the booking calendar and choose a time from the openings you see there.',
  },
  {
    icon: 'message' as const,
    title: 'Talk it through for 60 minutes',
    text: 'Jesse works through your calls, your messages and your after-hours gaps with you, in plain talk and real examples.',
  },
  {
    icon: 'layers' as const,
    title: 'Keep the written blueprint',
    text: 'You get the plan in writing. It is yours whether you build with Back Forty Apps or not.',
  },
];

const points = [
  { icon: 'clock' as const, text: 'Choose a time yourself, with no back and forth by e-mail.' },
  { icon: 'calendar' as const, text: 'Book only after you have paid for the Blueprint Call.' },
  { icon: 'users' as const, text: 'You talk with Jesse Weimer himself, the man who builds and runs it.' },
];

const covers = [
  { label: 'Length', value: 'A paid 60 minute working call.' },
  { label: 'Price', value: '$499, one time.' },
  { label: 'What you keep', value: 'A written blueprint, yours either way.' },
  { label: 'Credit toward a build', value: 'The full $499 comes off any build you book within 30 days.' },
];

export default function BookACallPage() {
  return (
    <div data-page="/book-a-call">
      <section className="section">
        <div className="wrap">
          <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_2fr]">
            <p className="eyebrow">Book a call</p>
            <div>
              <div className="gold-rule" />
              <h1 className="t-page font-display font-bold text-ink">How the Blueprint Call works</h1>
              <p className="t-lead measure mt-6 text-ink">
                You pay first, then you pick your time. Four plain steps, start to finish.
              </p>
            </div>
          </div>
          <ol className="mt-12 grid gap-0 md:ml-[calc(33.333%+8px)]">
            {steps.map((s) => (
              <li
                key={s.title}
                className="flex items-start gap-4 border-t border-line py-6 last:border-b"
              >
                <span className="icon-tile shrink-0">
                  <Icon name={s.icon} className="h-6 w-6" />
                </span>
                <div className="min-w-0">
                  <h2 className="t-card font-display font-semibold text-ink">{s.title}</h2>
                  <p className="measure mt-2 text-base leading-relaxed text-ink">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section tone-tint">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-2 items-center">
            <div>
              <div className="gold-rule" />
              <h2 className="t-section font-display font-bold text-ink">Open the booking calendar</h2>
              <p className="measure mt-4 text-base leading-relaxed text-ink">
                Paid for your Blueprint Call? The calendar shows the openings that are free. Pick one and you are on the books.
              </p>
              <ul className="mt-6 flex flex-col gap-4">
                {points.map((p) => (
                  <li key={p.text} className="flex items-start gap-4">
                    <span className="icon-tile shrink-0">
                      <Icon name={p.icon} className="h-6 w-6" />
                    </span>
                    <span className="min-w-0 pt-2 text-base leading-relaxed text-ink">{p.text}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card flex flex-col gap-6">
              <p className="eyebrow">Good to know</p>
              <p className="font-display text-2xl font-semibold leading-snug text-ink">
                Front Desk plans start direct, no call needed. Custom work starts with the Blueprint Call.
              </p>
              <div>
                <a
                  className="btn"
                  href="https://calendly.com/jesseandjoytx/blueprint-call-paid"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open the booking calendar
                </a>
              </div>
              <p className="text-base leading-relaxed text-muted">
                The calendar opens in a new tab. Haven&apos;t paid yet? Start on the{' '}
                <Link href="/pricing">pricing page</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="gold-rule" />
          <h2 className="t-section font-display font-bold text-ink">What the call covers</h2>
          <p className="measure mt-4 text-base leading-relaxed text-ink">
            It&apos;s a working call, not a demo. Here are the facts in one place.
          </p>
          <dl className="mt-8 max-w-4xl">
            {covers.map((c) => (
              <div
                key={c.label}
                className="flex flex-col gap-1 border-t border-line py-4 last:border-b sm:flex-row sm:justify-between sm:gap-8"
              >
                <dt className="font-display text-lg font-semibold text-ink">{c.label}</dt>
                <dd className="text-base leading-relaxed text-ink sm:max-w-md sm:text-right">{c.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section tone-tint">
        <div className="wrap">
          <div className="grid gap-10 md:grid-cols-2 items-center">
            <div>
              <div className="gold-rule" />
              <h2 className="t-section font-display font-bold text-ink">Which path is yours</h2>
              <p className="measure mt-4 text-base leading-relaxed text-ink">
                Not every business needs a call first. Pick the way in that matches what you want built.
              </p>
            </div>
            <ul className="flex flex-col">
              <li className="border-t border-line py-6">
                <h3 className="t-card font-display font-semibold text-ink">You want a Front Desk plan</h3>
                <p className="mt-2 text-base leading-relaxed text-ink">
                  Skip the call and start direct. See what each plan includes on the{' '}
                  <Link href="/pricing">pricing page</Link>.
                </p>
              </li>
              <li className="border-t border-line py-6">
                <h3 className="t-card font-display font-semibold text-ink">You need something custom</h3>
                <p className="mt-2 text-base leading-relaxed text-ink">
                  Start with the Blueprint Call. You leave with a written plan and the $499 credited toward a build within 30 days.
                </p>
              </li>
              <li className="border-y border-line py-6">
                <h3 className="t-card font-display font-semibold text-ink">You have a question first</h3>
                <p className="mt-2 text-base leading-relaxed text-ink">
                  Write to Jesse at <a href="mailto:info@backfortyapps.com">info@backfortyapps.com</a>. He&apos;s in Longview, Texas, and he answers himself.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
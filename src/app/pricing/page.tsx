import type { Metadata } from 'next';
import Link from 'next/link';
import { Icon } from '@/components/illustrations';
import { PlanCard } from '@/components/site-parts';

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'Front Desk is $297 a month. Front Desk Plus is $497 a month. The Blueprint Call is $499 one time. Plain prices, no setup fee on Front Desk.',
};

const terms = [
  'Front Desk is $297 a month, with no setup fee.',
  'Front Desk is month to month, so you are not locked in.',
  'Front Desk Plus is $497 a month and adds phone answering and calendar booking.',
  'The Blueprint Call is $499, paid one time.',
  'You keep the written blueprint whether or not you build with us.',
  'The full $499 comes off any build you book within 30 days.',
  'Anything the front desk cannot answer goes to you as a message.',
  'Prices are the ones on this page. Nothing is added behind them.',
];

const faqs = [
  {
    q: 'Do I need a call before I start Front Desk?',
    a: 'No. Front Desk plans start direct, no call needed. Custom work is the part that starts with a Blueprint Call.',
  },
  {
    q: 'What is the difference between Front Desk and Front Desk Plus?',
    a: 'Front Desk is a website chat agent at $297 a month. Front Desk Plus is $497 a month and adds phone answering and calendar booking on top of the website chat.',
  },
  {
    q: 'What happens to the $499 if I build something after the Blueprint Call?',
    a: 'The full $499 comes off any build you book within 30 days. If you decide not to build, you still keep the written blueprint.',
  },
  {
    q: 'What if a customer asks for a price I have not approved?',
    a: 'The front desk does not guess. It takes a message and hands it to you, so you stay the one who sets the price.',
  },
  {
    q: 'Who do I deal with if I have a question?',
    a: 'Jesse Weimer builds and keeps up every front desk himself, and he answers to his customers directly. Write to info@backfortyapps.com and ask before you pick a plan.',
  },
];

export default function PricingPage() {
  return (
    <div data-page="/pricing">
      <section className="section canvas bg-canvas">
        <div className="wrap">
          <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_2fr]">
            <div>
              <div className="gold-rule" aria-hidden="true" />
              <p className="eyebrow mt-4">Pricing</p>
            </div>
            <div>
              <h1 className="t-page font-display font-bold">
                Three ways to start. <span className="t-accent">The price is up front.</span>
              </h1>
              <p className="t-lead measure mt-6">
                Two monthly plans and one paid working call. Every number is on this page, and none of it changes after you read it.
              </p>
              <p className="measure mt-4 text-base leading-relaxed text-ink">
                Want to see how the front desk handles a missed call first? The demo is on the{' '}
                <Link href="/">home page</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section tone-tint">
        <div className="wrap">
          <div className="gold-rule" aria-hidden="true" />
          <h2 className="t-section mt-4 font-display font-bold">Front Desk and Front Desk Plus</h2>
          <p className="t-lead measure mt-4">
            Both plans run month to month. Pick website chat alone, or add the phone and your calendar.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <PlanCard
              name="Front Desk"
              kind="Monthly"
              price="$297"
              priceNote="a month"
              summary="A website chat agent that answers visitors in your words while you are out working. No setup fee, month to month."
              features={[
                'Website chat agent',
                'No setup fee',
                'Month to month',
              ]}
              icon="message"
              ctaLabel="Start Front Desk"
              ctaHref="https://buy.stripe.com/8x26oJbt29Epf58e4h5os02"
            />
            <PlanCard
              name="Front Desk Plus"
              kind="Monthly"
              price="$497"
              priceNote="a month"
              summary="Website chat, phone answering and calendar booking together, so a missed call becomes a booked job."
              features={[
                'Website chat agent',
                'Phone answering',
                'Calendar booking with your real openings',
              ]}
              icon="phone"
              ctaLabel="Start Front Desk Plus"
              ctaHref="https://buy.stripe.com/00waEZgNm7wh5uy4tH5os03"
            />
          </div>
          <p className="measure mt-8 text-base leading-relaxed text-ink">
            Front Desk plans start direct, right from the buttons above. If you would rather ask something first, email{' '}
            <a href="mailto:info@backfortyapps.com">info@backfortyapps.com</a> and Jesse will write back himself.
          </p>
        </div>
      </section>

      <section className="section bg-canvas">
        <div className="wrap">
          <div className="grid gap-10 md:grid-cols-2 items-center">
            <div>
              <div className="gold-rule" aria-hidden="true" />
              <h2 className="t-section mt-4 font-display font-bold">Inside the Blueprint Call</h2>
              <p className="t-lead measure mt-4">
                Some jobs do not fit a standard plan. The Blueprint Call is where custom work starts.
              </p>
              <p className="measure mt-4 text-base leading-relaxed text-ink">
                You spend 60 minutes working through your business with Jesse. You leave with a written blueprint, and it is yours to keep even if you never build with us.
              </p>
              <p className="measure mt-4 text-base leading-relaxed text-ink">
                If you do book a build within 30 days, the full $499 comes off it. The{' '}
                <Link href="/book-a-call">Book a Call page</Link> explains how the call works.
              </p>
            </div>
            <PlanCard
              name="Blueprint Call"
              kind="One time"
              price="$499"
              priceNote="one time"
              summary="A paid 60 minute working call and a written blueprint you keep."
              features={[
                'A paid 60 minute working call',
                'A written blueprint you keep either way',
                'The full $499 comes off any build you book within 30 days',
              ]}
              icon="doc"
              ctaLabel="Book the Blueprint Call"
              ctaHref="https://buy.stripe.com/28EdRbcx64k52im2lz5os04"
            />
          </div>
        </div>
      </section>

      <section className="section tone-tint">
        <div className="wrap">
          <div className="gold-rule" aria-hidden="true" />
          <h2 className="t-section mt-4 font-display font-bold">Plain terms</h2>
          <p className="t-lead measure mt-4">
            Here is what you are agreeing to, in short lines.
          </p>
          <ul className="mt-8 grid gap-x-10 gap-y-4 md:grid-cols-2">
            {terms.map((t) => (
              <li key={t} className="flex items-start gap-3 text-base leading-relaxed text-ink">
                <Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-brand" />
                <span className="min-w-0">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-canvas">
        <div className="wrap">
          <div className="gold-rule" aria-hidden="true" />
          <h2 className="t-section mt-4 font-display font-bold">Pricing questions</h2>
          <p className="t-lead measure mt-4">
            The things owners ask before they pick a plan.
          </p>
          <div className="mt-8 max-w-3xl">
            {faqs.map((f, i) => (
              <details key={f.q} className="group border-b border-line py-2 first:border-t" open={i === 0}>
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-3 t-card hover:underline [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">{f.q}</span>
                  <span
                    aria-hidden="true"
                    className="text-2xl leading-none transition-transform motion-reduce:transition-none group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-4 text-base leading-relaxed text-ink">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section tone-dark">
        <div className="wrap">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="t-section font-display font-bold">Not sure which one fits?</h2>
              <p className="measure mt-4 text-base leading-relaxed">
                Start with the Blueprint Call and sort it out with Jesse in one working hour.
              </p>
            </div>
            <Link href="/book-a-call" className="btn">
              See how to book a call
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
import type { Metadata } from 'next';
import { Icon } from '@/components/illustrations';
import { SiteHero } from '@/components/site-hero';
import { PlanCard } from '@/components/site-parts';

export const metadata: Metadata = {
  title: 'Back Forty Apps | An AI front desk for after-hours calls in Longview, Texas',
  description:
    'Back Forty Apps answers your website chat, phone and calendar while you are out working. Built and kept up by Jesse Weimer in Longview, Texas.',
};

function Head({ kicker, title, intro }: { kicker: string; title: string; intro: string }) {
  return (
    <div className="mb-12">
      <div className="gold-rule" aria-hidden="true" />
      <p className="eyebrow mt-4">{kicker}</p>
      <h2 className="t-section mt-3 font-display font-bold">{title}</h2>
      <p className="measure mt-4 text-lg leading-relaxed text-ink">{intro}</p>
    </div>
  );
}

function Line({ who, text, desk }: { who: string; text: string; desk?: boolean }) {
  return (
    <li className={`border-l-2 py-1 pl-4 ${desk ? 'border-brass' : 'border-line-strong'}`}>
      <p className="eyebrow">{who}</p>
      <p className="mt-1 text-base leading-relaxed text-ink">{text}</p>
    </li>
  );
}

function Transcript({
  label,
  time,
  children,
  open,
}: {
  label: string;
  time: string;
  children: React.ReactNode;
  open?: boolean;
}) {
  return (
    <details className="group border-t border-line pt-6" open={open}>
      <summary className="btn cursor-pointer list-none [&::-webkit-details-marker]:hidden">
        <Icon name="arrow" className="mr-2 h-5 w-5" />
        <span className="group-open:hidden">Play {label}</span>
        <span className="hidden group-open:inline">Hide {label}</span>
      </summary>
      <p className="mt-4 text-sm text-muted">{time}</p>
      <ol className="mt-4 flex flex-col gap-4">{children}</ol>
    </details>
  );
}

const faqs = [
  {
    q: 'What happens when it does not know the answer?',
    a: 'It does not guess. It takes a message from the person and sends it straight to you, so you can answer it yourself.',
  },
  {
    q: 'Can it quote prices for me?',
    a: 'Only the answers you have approved. If someone asks for a price you have not set, it takes their details and hands the question to you.',
  },
  {
    q: 'Do I have to get on a call before I start?',
    a: 'No. Front Desk plans start direct. Custom work starts with a paid Blueprint Call, and you can read how each one works on the pricing page.',
  },
  {
    q: 'Is the demo above the real thing?',
    a: 'The demo is scripted so you can see the flow. The live version runs on your site, with your answers and your guardrails.',
  },
];

export default function HomePage() {
  return (
    <div data-page="/">
      <SiteHero />

      <section id="demo" className="section tone-tint scroll-mt-24">
        <div className="wrap grid gap-10 md:grid-cols-2 md:items-start">
          <div>
            <div className="gold-rule" aria-hidden="true" />
            <p className="eyebrow mt-4">7:42 PM · Longview, Texas</p>
            <h2 className="t-section mt-3 font-display font-bold">Watch a missed call get caught</h2>
            <p className="measure mt-4 text-lg leading-relaxed text-ink">
              Step through two scenes at your own pace. In the first, a booking lands while the owner is off the clock. In the second, the front desk knows where its job ends.
            </p>
            <p className="measure mt-6 border-l-2 border-brass pl-4 text-base leading-relaxed text-ink">
              This is a scripted demo. The live version runs on your site, with your answers and your guardrails.
            </p>
          </div>
          <div className="flex flex-col gap-8">
            <Transcript label="scene one" time="A homeowner messages a fictional plumbing company at 7:42 PM.">
              <Line who="Homeowner" text="Water heater is leaking, can someone come tomorrow?" />
              <Line desk who="Front desk, seconds later" text="Sorry about the leak. I can get that on the schedule. What's the address?" />
              <Line who="Homeowner" text="214 Cedar Lane." />
              <Line desk who="Front desk" text="Thanks. What's the best number to call you back on?" />
              <Line who="Homeowner" text="The same number I'm texting from." />
              <Line desk who="Front desk" text="Got it. I have two openings tomorrow: 9:00 AM or 1:00 PM. Which works?" />
              <Line who="Homeowner" text="9 works." />
              <Line desk who="Front desk" text="You're booked for 9:00 AM tomorrow. The owner has your details." />
              <Line desk who="Summary sent to the owner" text="Leaking water heater at 214 Cedar Lane. Callback on the number they texted from. Booked for 9:00 AM tomorrow." />
            </Transcript>
            <Transcript label="scene two" time="A caller asks for a price the owner has not approved.">
              <Line who="Caller" text="How much to replace a 50-gallon water heater?" />
              <Line desk who="Front desk" text="I can't quote that myself, and I won't guess. Can I take your name so the owner can get back to you?" />
              <Line who="Caller" text="Sure. It's Dana." />
              <Line desk who="Front desk" text="Thanks, Dana. I've passed your question to the owner. They'll follow up with you." />
              <Line desk who="Message to the owner" text="Dana asked for a price on a water heater replacement. No price was given. Please follow up." />
            </Transcript>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Head
            kicker="What it does"
            title="Three jobs, done while you work"
            intro="Back Forty Front Desk covers the work you can't do from a roof or a crawl space. It sticks to what you've told it."
          />
          <div className="grid gap-6 md:grid-cols-3">
            <article className="card flex flex-col gap-4 md:col-span-2 md:row-span-2">
              <span className="icon-tile"><Icon name="message" className="h-6 w-6" /></span>
              <h3 className="t-card font-display font-semibold">Answers day and night</h3>
              <p className="measure text-lg leading-relaxed text-ink">
                Website chat gets an answer in seconds, in your words. A customer who writes at 7:42 on a Tuesday night doesn't wait until morning to hear from someone.
              </p>
            </article>
            <article className="card flex flex-col gap-4">
              <span className="icon-tile"><Icon name="calendar" className="h-6 w-6" /></span>
              <h3 className="t-card font-display font-semibold">Books the work</h3>
              <p className="text-base leading-relaxed text-ink">
                It books into your real openings on your calendar. That comes with Front Desk Plus.
              </p>
            </article>
            <article className="card flex flex-col gap-4">
              <span className="icon-tile"><Icon name="doc" className="h-6 w-6" /></span>
              <h3 className="t-card font-display font-semibold">Hands you the summary</h3>
              <p className="text-base leading-relaxed text-ink">
                Every conversation lands with you as a plain summary. Anything it can't answer goes straight to you as a message.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section tone-tint">
        <div className="wrap">
          <Head
            kicker="Guardrails"
            title="What it won't do"
            intro="A front desk that talks too much costs you jobs. These are the lines it holds."
          />
          <ul className="grid gap-x-10 gap-y-4 md:grid-cols-2">
            {[
              'It won\u2019t guess at a price you haven\u2019t approved. It takes a message instead.',
              'It won\u2019t make up answers. If it doesn\u2019t know, the question comes to you.',
              'It won\u2019t keep conversations to itself. Every one reaches you as a plain summary.',
              'It won\u2019t lock Front Desk into a contract. That plan is month to month.',
              'It won\u2019t charge a setup fee on Front Desk, the website chat plan.',
              'It won\u2019t sound like a robot reading a script. It answers in your words.',
            ].map((t) => (
              <li key={t} className="flex items-start gap-3 text-base leading-relaxed text-ink">
                <Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-brand" />
                <span className="min-w-0">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-6 md:grid-cols-[minmax(0,1fr)_2fr]">
          <div>
            <div className="gold-rule" aria-hidden="true" />
            <p className="eyebrow mt-4">Who answers to you</p>
          </div>
          <div>
            <h2 className="t-section font-display font-bold">One man builds it, keeps it up and answers for it.</h2>
            <p className="measure mt-6 text-lg leading-relaxed text-ink">
              Jesse Weimer spent 24 years in construction before he started Back Forty Apps in Longview, Texas. He knows what a missed call costs a small shop, and he answers to his customers himself.
            </p>
            <p className="measure mt-4 text-base leading-relaxed text-ink">
              Want to talk it through first? <a href="/book-a-call" className="underline">Here is how the Blueprint Call works</a>.
            </p>
          </div>
        </div>
      </section>

      <section className="section tone-tint">
        <div className="wrap">
          <Head
            kicker="Plans at a glance"
            title="Pick the front desk that fits"
            intro="Start with website chat, or add phone and calendar. The full details are on the pricing page."
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <PlanCard
              name="Front Desk"
              kind="Monthly"
              icon="message"
              price="$297"
              priceNote="a month"
              summary="Website chat agent. No setup fee, month to month."
            />
            <PlanCard
              name="Front Desk Plus"
              kind="Monthly"
              icon="phone"
              price="$497"
              priceNote="a month"
              summary="Website chat, phone answering and calendar booking."
            />
            <PlanCard
              name="Blueprint Call"
              kind="One time"
              icon="doc"
              price="$499"
              priceNote="one time"
              summary="A paid 60 minute working call and a written blueprint you keep."
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Head
            kicker="Questions owners ask"
            title="Straight answers"
            intro="The things tradespeople ask before they hand over their phone and their website chat."
          />
          <div className="max-w-3xl">
            {faqs.map((f, i) => (
              <details key={f.q} className="group border-b border-line py-2 first:border-t" open={i === 0}>
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-3 t-card hover:underline [&::-webkit-details-marker]:hidden">
                  <span>{f.q}</span>
                  <span aria-hidden="true" className="text-2xl leading-none transition-transform motion-reduce:transition-none group-open:rotate-45">+</span>
                </summary>
                <p className="pb-4 text-base leading-relaxed text-ink">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section tone-brand">
        <div className="wrap flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="t-card max-w-2xl font-display font-semibold">
            The next call after hours is already yours. Let&apos;s make sure it gets answered.
          </p>
          <a href="/pricing" className="btn">See pricing</a>
        </div>
      </section>
    </div>
  );
}
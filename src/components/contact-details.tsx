/**
 * Written by the engine: the contact details of this site. Only what the owner gave; what is missing is said in a sentence,
 * never as a bracket or an empty row. To add a detail, add a row with the owner's own value.
 */
const ROWS: readonly { label: string; value: string; href?: string }[] = [{"label":"Address","value":"Longview, Texas"},{"label":"Email","value":"info@backfortyapps.com","href":"mailto:info@backfortyapps.com"}];
const HOURS: readonly { days: string; time: string }[] = [];
const NOTE = "";

export function ContactDetails({ className = '' }: { className?: string }) {
  return (
    <div className={className}>
      {ROWS.length || HOURS.length ? (
        <dl>
          {ROWS.map((r) => (
            <div key={r.label} className="flex flex-col gap-1 border-t border-line py-4 sm:flex-row sm:justify-between sm:gap-6">
              <dt className="font-semibold">{r.label}</dt>
              <dd className="sm:text-right">
                {r.href ? (
                  <a href={r.href} className="inline-flex min-h-11 items-center underline underline-offset-4">
                    {r.value}
                  </a>
                ) : (
                  r.value
                )}
              </dd>
            </div>
          ))}
          {HOURS.map((h) => (
            <div key={h.days} className="flex flex-col gap-1 border-t border-line py-4 sm:flex-row sm:justify-between sm:gap-6">
              <dt className="font-semibold">{h.days}</dt>
              <dd className="sm:text-right">{h.time}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      {NOTE ? <p className="t-lead measure">{NOTE}</p> : null}
    </div>
  );
}

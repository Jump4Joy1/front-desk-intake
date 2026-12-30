import { Icon } from '@/components/illustrations';

type PlanIcon =
  | 'check' | 'arrow' | 'clock' | 'calendar' | 'pin' | 'phone' | 'mail' | 'message'
  | 'home' | 'key' | 'shield' | 'heart' | 'leaf' | 'droplet' | 'sun' | 'sparkles'
  | 'scissors' | 'tool' | 'brush' | 'utensils' | 'coffee' | 'camera' | 'users'
  | 'truck' | 'car' | 'box' | 'doc' | 'globe' | 'layers' | 'compass';

type PlanCardProps = {
  name: string;
  kind: string;
  summary: string;
  price?: string;
  priceNote?: string;
  features?: string[];
  icon?: PlanIcon;
  ctaLabel?: string;
  ctaHref?: string;
};

export function PlanCard({
  name,
  kind,
  summary,
  price,
  priceNote,
  features = [],
  icon = 'layers',
  ctaLabel,
  ctaHref,
}: PlanCardProps) {
  return (
    <article className="card flex h-full w-full flex-col gap-4 text-left">
      <div className="flex items-center gap-4">
        <span className="icon-tile">
          <Icon name={icon} className="h-6 w-6" />
        </span>
        <p className="eyebrow">{kind}</p>
      </div>

      <h3 className="t-card font-display font-semibold">{name}</h3>

      {price ? (
        <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <span className="font-display text-3xl font-bold text-ink">{price}</span>
          {priceNote ? <span className="text-base text-muted">{priceNote}</span> : null}
        </p>
      ) : null}

      <p className="measure text-base leading-relaxed text-ink">{summary}</p>

      {features.length > 0 ? (
        <ul className="mt-2 flex flex-col gap-3 border-t border-line pt-4">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-3 text-base leading-relaxed text-ink">
              <Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-brand" />
              <span className="min-w-0">{feature}</span>
            </li>
          ))}
        </ul>
      ) : null}

      {ctaLabel && ctaHref ? (
        <p className="mt-auto pt-2">
          <a href={ctaHref} className="btn" target="_blank" rel="noreferrer">
            {ctaLabel}
          </a>
        </p>
      ) : null}
    </article>
  );
}
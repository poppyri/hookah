import { PROMO_ITEMS } from '../data/loungeData';

interface PromosSectionProps {
  onOpenBooking: (zone?: string) => void;
}

export function PromosSection({ onOpenBooking }: PromosSectionProps) {
  return (
    <section id="promos" className="py-16 lg:py-section border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
            Акции и специальные предложения
          </h2>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            Особые условия для дневных визитов, компаний и именинников в
            кальянной ПЕПЕЛ.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {PROMO_ITEMS.map((promo) => (
            <article
              key={promo.id}
              className="h-full p-gutter-xl rounded bg-surface-container-low border border-outline-variant flex flex-col justify-between gap-gutter-lg"
            >
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="px-3 py-1 rounded-full bg-surface-container-high border border-outline-variant font-label text-label-sm text-secondary whitespace-nowrap">
                    {promo.schedule}
                  </span>
                  <span className="font-mono text-mono-md text-primary tabular-nums whitespace-nowrap shrink-0">
                    {promo.badgeValue}
                  </span>
                </div>

                <h3 className="font-headline text-headline-md text-on-surface">
                  {promo.title}
                </h3>

                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {promo.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onOpenBooking(promo.defaultZone)}
                className="self-start font-label text-label-lg text-primary hover:underline cursor-pointer whitespace-nowrap"
              >
                {promo.ctaLabel}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

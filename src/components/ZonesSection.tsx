import { useState, type KeyboardEvent } from 'react';
import { ZONES, type ZoneId } from '../data/loungeData';
import { LoungeImage } from './LoungeImage';

interface ZonesSectionProps {
  onOpenBooking: (zone?: string, time?: string) => void;
}

export function ZonesSection({ onOpenBooking }: ZonesSectionProps) {
  const [activeZoneId, setActiveZoneId] = useState<ZoneId>('main');
  const activeZone = ZONES.find((z) => z.id === activeZoneId) ?? ZONES[0];

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setActiveZoneId(ZONES[(index + 1) % ZONES.length].id);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setActiveZoneId(ZONES[(index - 1 + ZONES.length) % ZONES.length].id);
    }
  };

  return (
    <section
      id="zones"
      className="py-16 lg:py-section bg-surface-container-lowest border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Три пространства под разный ритм вечера
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Выберите зал, проверьте свободные слоты на сегодня и закрепите
              стол в один клик.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Зоны лаунжа"
            className="inline-flex flex-wrap gap-gutter-sm"
          >
            {ZONES.map((zone, index) => {
              const isSelected = zone.id === activeZoneId;
              return (
                <button
                  key={zone.id}
                  role="tab"
                  id={`tab-zone-${zone.id}`}
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`panel-zone-${zone.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveZoneId(zone.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`inline-flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-surface-container-high text-on-surface border border-primary'
                      : 'bg-surface-container-low text-on-surface-variant border border-outline-variant hover:text-on-surface'
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-title-md ${
                      isSelected ? 'text-secondary' : ''
                    }`}
                    aria-hidden="true"
                  >
                    {zone.tabIcon}
                  </span>
                  <span className="font-label text-label-lg">
                    {zone.tabLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          id={`panel-zone-${activeZone.id}`}
          role="tabpanel"
          aria-labelledby={`tab-zone-${activeZone.id}`}
          tabIndex={0}
          className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch"
        >
          <div className="lg:col-span-7 overflow-hidden rounded border border-outline-variant bg-surface-container">
            <LoungeImage
              src={activeZone.imageUrl}
              alt={activeZone.imageAlt}
              className="w-full h-96 lg:h-full lg:min-h-96 object-cover"
              fallbackLabel={activeZone.title}
            />
          </div>

          <article className="lg:col-span-5 flex flex-col justify-between p-gutter-xl rounded bg-surface-container border border-outline-variant gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-sm text-secondary">
                  {activeZone.availability}
                </span>
                <span className="font-mono text-mono-md text-on-surface-variant tabular-nums">
                  {activeZone.capacity}
                </span>
              </div>

              <h3 className="font-headline text-headline-md text-on-surface">
                {activeZone.title}
              </h3>

              <p className="font-body text-body-md text-on-surface-variant">
                {activeZone.description}
              </p>

              <div className="flex flex-col gap-gutter-xs pt-gutter-sm">
                <span className="font-label text-label-sm text-outline">
                  Ближайшие свободные слоты сегодня:
                </span>
                <div className="flex flex-wrap gap-gutter-sm">
                  {activeZone.slots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() =>
                        onOpenBooking(activeZone.bookingName, slot)
                      }
                      className="px-3 py-1.5 rounded bg-surface-container-low border border-outline-variant hover:border-primary font-mono text-mono-md text-on-surface tabular-nums transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <footer className="pt-gutter-md border-t border-outline-variant flex items-center justify-between gap-gutter-md">
              <span
                className={`font-mono text-mono-md tabular-nums ${
                  activeZone.id === 'vip'
                    ? 'text-on-surface'
                    : 'text-on-surface-variant'
                }`}
              >
                {activeZone.deposit}
              </span>
              <button
                type="button"
                onClick={() => onOpenBooking(activeZone.bookingName)}
                className="px-gutter-lg py-2.5 rounded bg-primary-container text-on-primary-container hover:opacity-90 transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0"
              >
                <span className="font-label text-label-lg">Выбрать зал</span>
              </button>
            </footer>
          </article>
        </div>
      </div>
    </section>
  );
}

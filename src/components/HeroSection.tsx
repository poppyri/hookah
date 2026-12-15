import { HERO_IMAGE_URL } from '../data/loungeData';
import { LoungeImage } from './LoungeImage';

interface HeroSectionProps {
  onOpenBooking: (zone?: string) => void;
}

export function HeroSection({ onOpenBooking }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden border-b border-outline-variant bg-surface-container-lowest">
      <div className="absolute inset-0">
        <LoungeImage
          src={HERO_IMAGE_URL}
          alt="Интерьер кальянной ПЕПЕЛ в тёмных тонах с мягким тёплым светом"
          className="w-full h-full object-cover opacity-70"
          fallbackLabel="ПЕПЕЛ Лаунж"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-surface/95 via-surface/70 to-surface/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-surface/35" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-24">
        <div className="max-w-2xl flex flex-col gap-gutter-lg">
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
            Искусство тихого дыма и выдержанного вкуса
          </h1>

          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Архитектурный лаунж в тёмном дереве и камне. Более 120 позиций
            авторского табака, китайский чай проливом и камерные вечера без
            суеты.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary-container text-on-primary-container hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap shrink-0"
            >
              <span
                className="material-symbols-outlined text-title-md"
                aria-hidden="true"
              >
                calendar_today
              </span>
              <span className="font-label text-label-lg">
                Забронировать стол
              </span>
            </button>

            <a
              href="#menu"
              className="inline-flex items-center justify-center px-gutter-lg py-3 rounded bg-surface-container-high text-on-surface border border-outline-variant hover:bg-surface-container-highest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
            >
              <span className="font-label text-label-lg">Смотреть меню</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
